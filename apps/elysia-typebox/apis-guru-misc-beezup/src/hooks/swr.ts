import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOrdersKey() {
  return ['orders'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostOrdersV3BatchesChangeOrdersKey() {
  return ['orders', '/orders/v3/batches/changeOrders', 'POST'] as const
}

export function usePostOrdersV3BatchesChangeOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.v3.batches.changeOrders.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.orders.v3.batches.changeOrders.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.v3.batches.changeOrders.post>[0]
      options: Parameters<typeof client.orders.v3.batches.changeOrders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersV3BatchesChangeOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orders.v3.batches.changeOrders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.v3.batches.changeOrders.post>[0]
        options: Parameters<typeof client.orders.v3.batches.changeOrders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.v3.batches.changeOrders.post>[0]
            options: Parameters<typeof client.orders.v3.batches.changeOrders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.v3.batches.changeOrders.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersV3BatchesChangeOrdersChangeOrderTypeKey() {
  return ['orders', '/orders/v3/batches/changeOrders/{changeOrderType}', 'POST'] as const
}

export function usePostOrdersV3BatchesChangeOrdersChangeOrderType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3.batches.changeOrders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[0]
        options: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersV3BatchesChangeOrdersChangeOrderTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[0]
        options: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[0]
            options: Parameters<ReturnType<typeof client.orders.v3.batches.changeOrders>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.v3.batches
          .changeOrders(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersV3BatchesClearMerchantOrderInfosKey() {
  return ['orders', '/orders/v3/batches/clearMerchantOrderInfos', 'POST'] as const
}

export function usePostOrdersV3BatchesClearMerchantOrderInfos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[0]
      options?: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersV3BatchesClearMerchantOrderInfosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[0]
        options?: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[0]
            options?: Parameters<typeof client.orders.v3.batches.clearMerchantOrderInfos.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.v3.batches.clearMerchantOrderInfos.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersV3BatchesSetMerchantOrderInfosKey() {
  return ['orders', '/orders/v3/batches/setMerchantOrderInfos', 'POST'] as const
}

export function usePostOrdersV3BatchesSetMerchantOrderInfos<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orders.v3.batches.setMerchantOrderInfos.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.orders.v3.batches.setMerchantOrderInfos.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[0]
      options?: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersV3BatchesSetMerchantOrderInfosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orders.v3.batches.setMerchantOrderInfos.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[0]
        options?: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[0]
            options?: Parameters<typeof client.orders.v3.batches.setMerchantOrderInfos.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.v3.batches.setMerchantOrderInfos.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersV3HarvestKey() {
  return ['orders', '/orders/v3/harvest', 'POST'] as const
}

export function usePostOrdersV3Harvest<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.harvest.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.v3.harvest.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.orders.v3.harvest.post>[0]
      options?: Parameters<typeof client.orders.v3.harvest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersV3HarvestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.orders.v3.harvest.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.orders.v3.harvest.post>[0]
        options?: Parameters<typeof client.orders.v3.harvest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.orders.v3.harvest.post>[0]
            options?: Parameters<typeof client.orders.v3.harvest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.v3.harvest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersV3ListFullKey() {
  return ['orders', '/orders/v3/list/full', 'POST'] as const
}

export function usePostOrdersV3ListFull<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.list.full.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.v3.list.full.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.v3.list.full.post>[0]
      options: Parameters<typeof client.orders.v3.list.full.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersV3ListFullKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.orders.v3.list.full.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.v3.list.full.post>[0]
        options: Parameters<typeof client.orders.v3.list.full.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.v3.list.full.post>[0]
            options: Parameters<typeof client.orders.v3.list.full.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.v3.list.full.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersV3ListLightKey() {
  return ['orders', '/orders/v3/list/light', 'POST'] as const
}

export function usePostOrdersV3ListLight<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.list.light.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.v3.list.light.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.v3.list.light.post>[0]
      options?: Parameters<typeof client.orders.v3.list.light.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersV3ListLightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orders.v3.list.light.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.v3.list.light.post>[0]
        options?: Parameters<typeof client.orders.v3.list.light.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.v3.list.light.post>[0]
            options?: Parameters<typeof client.orders.v3.list.light.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.v3.list.light.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeKey(
  options?: Parameters<
    typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode', keyArgs] as const
}

export function useGetOrdersV3LovOrderManagementReadyMarketplaceBusinessCode<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrdersV3LovOrderManagementReadyMarketplaceBusinessCode<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3LovOrderManagementReadyMarketplaceBusinessCodeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<typeof client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.orders.v3.lov.orderManagementReadyMarketplaceBusinessCode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrdersV3StatusKey(
  options?: Parameters<typeof client.orders.v3.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders/v3/status', keyArgs] as const
}

export function useGetOrdersV3Status<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.orders.v3.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3StatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.v3.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrdersV3Status<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.v3.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.orders.v3.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3StatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.orders.v3.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.v3.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdHarvestKey() {
  return ['orders', '/orders/v3/{marketplaceTechnicalCode}/{accountId}/harvest', 'POST'] as const
}

export function usePostOrdersV3MarketplaceTechnicalCodeAccountIdHarvest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersV3MarketplaceTechnicalCodeAccountIdHarvestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.orders.v3>>['harvest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.orders
          .v3(params)(params2)
          .harvest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(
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

export function useGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.v3(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.v3(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(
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

export function useHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.v3(params)(params2)(params3).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.v3(params)(params2)(params3).head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoKey() {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/clearMerchantOrderInfo',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.orders
          .v3(params)(params2)(params3)
          .clearMerchantOrderInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestKey() {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/harvest',
    'POST',
  ] as const
}

export function usePostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['harvest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.orders
          .v3(params)(params2)(params3)
          .harvest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryKey(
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

export function useGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders
          .v3(params)(params2)(params3)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders
          .v3(params)(params2)(params3)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDKey(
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

export function useGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders
          .v3(params)(params2)(params3)
          .history(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>['history']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUIDKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders
          .v3(params)(params2)(params3)
          .history(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoKey() {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/setMerchantOrderInfo',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.orders
          .v3(params)(params2)(params3)
          .setMerchantOrderInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeKey() {
  return [
    'orders',
    '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/{changeOrderType}',
    'POST',
  ] as const
}

export function usePostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.v3>[0],
  params2: Parameters<ReturnType<typeof client.orders.v3>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.orders.v3>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.orders.v3>>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.orders
          .v3(params)(params2)(params3)(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PublicChannelsIndexKey() {
  return ['v2', '/v2/public/channels/'] as const
}

export function useGetV2PublicChannelsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.public.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.public.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PublicChannelsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.public.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.public.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PublicChannelsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.public.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.public.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PublicChannelsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.public.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.public.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PublicChannelsCountryIsoCodeKey(
  params: Parameters<typeof client.v2.public.channels>[0],
) {
  return ['v2', '/v2/public/channels/{countryIsoCode}', params] as const
}

export function useGetV2PublicChannelsCountryIsoCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.channels>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.public.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PublicChannelsCountryIsoCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.public.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PublicChannelsCountryIsoCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.channels>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.public.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PublicChannelsCountryIsoCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.public.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.public.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PublicLovIndexKey() {
  return ['v2', '/v2/public/lov/'] as const
}

export function useGetV2PublicLovIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.lov.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.public.lov.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2PublicLovIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.public.lov.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PublicLovIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.lov.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.public.lov.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2PublicLovIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.public.lov.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.public.lov.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2PublicLovListNameKey(params: Parameters<typeof client.v2.public.lov>[0]) {
  return ['v2', '/v2/public/lov/{listName}', params] as const
}

export function useGetV2PublicLovListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.lov>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.public.lov>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PublicLovListNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.public.lov(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PublicLovListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.public.lov>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.public.lov>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PublicLovListNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.public.lov>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.public.lov(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PublicSecurityLoginKey() {
  return ['v2', '/v2/public/security/login', 'POST'] as const
}

export function usePostV2PublicSecurityLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.public.security.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.public.security.login.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.public.security.login.post>[0]
      options?: Parameters<typeof client.v2.public.security.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PublicSecurityLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.public.security.login.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.public.security.login.post>[0]
        options?: Parameters<typeof client.v2.public.security.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.public.security.login.post>[0]
            options?: Parameters<typeof client.v2.public.security.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.public.security.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PublicSecurityLostpasswordKey() {
  return ['v2', '/v2/public/security/lostpassword', 'POST'] as const
}

export function usePostV2PublicSecurityLostpassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.public.security.lostpassword.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.public.security.lostpassword.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.public.security.lostpassword.post>[0]
      options?: Parameters<typeof client.v2.public.security.lostpassword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PublicSecurityLostpasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.public.security.lostpassword.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.public.security.lostpassword.post>[0]
        options?: Parameters<typeof client.v2.public.security.lostpassword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.public.security.lostpassword.post>[0]
            options?: Parameters<typeof client.v2.public.security.lostpassword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.public.security.lostpassword.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2PublicSecurityRegisterKey() {
  return ['v2', '/v2/public/security/register', 'POST'] as const
}

export function usePostV2PublicSecurityRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.public.security.register.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.public.security.register.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.public.security.register.post>[0]
      options?: Parameters<typeof client.v2.public.security.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PublicSecurityRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.public.security.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.public.security.register.post>[0]
        options?: Parameters<typeof client.v2.public.security.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.public.security.register.post>[0]
            options?: Parameters<typeof client.v2.public.security.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.public.security.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserAnalyticsIndexKey() {
  return ['v2', '/v2/user/analytics/'] as const
}

export function useGetV2UserAnalyticsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.analytics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.analytics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.user.analytics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.analytics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.analytics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.user.analytics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserAnalyticsReportsBydayKey() {
  return ['v2', '/v2/user/analytics/reports/byday', 'POST'] as const
}

export function usePostV2UserAnalyticsReportsByday<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.analytics.reports.byday.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.analytics.reports.byday.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.analytics.reports.byday.post>[0]
      options?: Parameters<typeof client.v2.user.analytics.reports.byday.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsReportsBydayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.analytics.reports.byday.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.analytics.reports.byday.post>[0]
        options?: Parameters<typeof client.v2.user.analytics.reports.byday.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.analytics.reports.byday.post>[0]
            options?: Parameters<typeof client.v2.user.analytics.reports.byday.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.analytics.reports.byday.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserAnalyticsTrackingStatusKey() {
  return ['v2', '/v2/user/analytics/tracking/status'] as const
}

export function useGetV2UserAnalyticsTrackingStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.analytics.tracking.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsTrackingStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.analytics.tracking.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsTrackingStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.analytics.tracking.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsTrackingStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.analytics.tracking.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.analytics.tracking.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}', params] as const
}

export function useGetV2UserAnalyticsStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.analytics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.analytics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.analytics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.analytics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdOptimisationsAllActionNameKey() {
  return ['v2', '/v2/user/analytics/{storeId}/optimisations/all/{actionName}', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdOptimisationsAllActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['all']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.user.analytics>['optimisations']['all']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.user.analytics>['optimisations']['all']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .optimisations.all(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameKey() {
  return [
    'v2',
    '/v2/user/analytics/{storeId}/optimisations/bycategory/{catalogCategoryId}/{actionName}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']
                >
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.analytics>['optimisations']['bycategory']
                >
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .optimisations.bycategory(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameKey() {
  return [
    'v2',
    '/v2/user/analytics/{storeId}/optimisations/bychannel/{channelId}/{actionName}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']
                >
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.analytics>['optimisations']['bychannel']
                >
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .optimisations.bychannel(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameKey() {
  return [
    'v2',
    '/v2/user/analytics/{storeId}/optimisations/byproduct/{productId}/{actionName}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']
                >
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.analytics>['optimisations']['byproduct']
                >
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .optimisations.byproduct(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdOptimisationsCopyKey() {
  return ['v2', '/v2/user/analytics/{storeId}/optimisations/copy', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdOptimisationsCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdOptimisationsCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.analytics>['optimisations']['copy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .optimisations.copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdOptimisationsActionNameKey() {
  return ['v2', '/v2/user/analytics/{storeId}/optimisations/{actionName}', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdOptimisationsActionName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['optimisations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdOptimisationsActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['optimisations']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .optimisations(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdReportsBycategoryKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/bycategory', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdReportsBycategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdReportsBycategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.analytics>['reports']['bycategory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.bycategory.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdReportsBychannelKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/bychannel', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdReportsBychannel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdReportsBychannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.analytics>['reports']['bychannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.bychannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdReportsBydayKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/byday', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdReportsByday<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdReportsBydayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.analytics>['reports']['byday']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.byday.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdReportsByproductKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/byproduct', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdReportsByproduct<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdReportsByproductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.analytics>['reports']['byproduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.byproduct.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdReportsFiltersKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}/reports/filters', params] as const
}

export function useGetV2UserAnalyticsStoreIdReportsFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdReportsFiltersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreIdReportsFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdReportsFiltersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdReportsFiltersReportFilterIdKey(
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

export function useGetV2UserAnalyticsStoreIdReportsFiltersReportFilterId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdReportsFiltersReportFilterIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.filters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreIdReportsFiltersReportFilterId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdReportsFiltersReportFilterIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.filters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UserAnalyticsStoreIdReportsFiltersReportFilterIdKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/filters/{reportFilterId}', 'PUT'] as const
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
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserAnalyticsStoreIdReportsFiltersReportFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.filters(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdKey() {
  return ['v2', '/v2/user/analytics/{storeId}/reports/filters/{reportFilterId}', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['reports']['filters']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.user.analytics>['reports']['filters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.user.analytics>['reports']['filters']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .reports.filters(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdRulesKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}/rules', params] as const
}

export function useGetV2UserAnalyticsStoreIdRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.analytics(params).rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreIdRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.analytics(params).rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdRulesKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdRulesExecutionsKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/analytics/{storeId}/rules/executions', params, keyArgs] as const
}

export function useGetV2UserAnalyticsStoreIdRulesExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdRulesExecutionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules.executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreIdRulesExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdRulesExecutionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['executions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules.executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdRulesRunKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/run', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdRulesRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdRulesRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.analytics>['rules']['run']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules.run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdRulesRuleIdKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}', params, params2] as const
}

export function useGetV2UserAnalyticsStoreIdRulesRuleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdRulesRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreIdRulesRuleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdRulesRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2UserAnalyticsStoreIdRulesRuleIdKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}', 'DELETE'] as const
}

export function useDeleteV2UserAnalyticsStoreIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UserAnalyticsStoreIdRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2UserAnalyticsStoreIdRulesRuleIdKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}', 'PATCH'] as const
}

export function usePatchV2UserAnalyticsStoreIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2UserAnalyticsStoreIdRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdDisableKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/disable', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdRulesRuleIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules(params2)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdEnableKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/enable', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdRulesRuleIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdRulesRuleIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules(params2)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdMovedownKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/movedown', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdRulesRuleIdMovedownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['movedown']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules(params2)
          .movedown.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdMoveupKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/moveup', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdRulesRuleIdMoveup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdRulesRuleIdMoveupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['moveup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules(params2)
          .moveup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserAnalyticsStoreIdRulesRuleIdRunKey() {
  return ['v2', '/v2/user/analytics/{storeId}/rules/{ruleId}/run', 'POST'] as const
}

export function usePostV2UserAnalyticsStoreIdRulesRuleIdRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.analytics>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserAnalyticsStoreIdRulesRuleIdRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.analytics>['rules']>['run']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .rules(params2)
          .run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdTrackingClicksKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/analytics/{storeId}/tracking/clicks', params, keyArgs] as const
}

export function useGetV2UserAnalyticsStoreIdTrackingClicks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdTrackingClicksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .tracking.clicks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreIdTrackingClicks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdTrackingClicksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['clicks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .tracking.clicks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdTrackingExternalordersKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/analytics/{storeId}/tracking/externalorders', params, keyArgs] as const
}

export function useGetV2UserAnalyticsStoreIdTrackingExternalorders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdTrackingExternalordersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .tracking.externalorders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreIdTrackingExternalorders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdTrackingExternalordersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.analytics>['tracking']['externalorders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .tracking.externalorders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdTrackingOrdersKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: Parameters<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/analytics/{storeId}/tracking/orders', params, keyArgs] as const
}

export function useGetV2UserAnalyticsStoreIdTrackingOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdTrackingOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .tracking.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreIdTrackingOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdTrackingOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['orders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .tracking.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserAnalyticsStoreIdTrackingStatusKey(
  params: Parameters<typeof client.v2.user.analytics>[0],
) {
  return ['v2', '/v2/user/analytics/{storeId}/tracking/status', params] as const
}

export function useGetV2UserAnalyticsStoreIdTrackingStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdTrackingStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .tracking.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserAnalyticsStoreIdTrackingStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.analytics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserAnalyticsStoreIdTrackingStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.analytics>['tracking']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .analytics(params)
          .tracking.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsIndexKey() {
  return ['v2', '/v2/user/catalogs/'] as const
}

export function useGetV2UserCatalogsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.catalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.catalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.user.catalogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsBeezupColumnsKey() {
  return ['v2', '/v2/user/catalogs/beezupColumns'] as const
}

export function useGetV2UserCatalogsBeezupColumns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.catalogs.beezupColumns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsBeezupColumnsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs.beezupColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsBeezupColumns<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.catalogs.beezupColumns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsBeezupColumnsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.catalogs.beezupColumns.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs.beezupColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsImportationsKey() {
  return ['v2', '/v2/user/catalogs/importations'] as const
}

export function useGetV2UserCatalogsImportations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.catalogs.importations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsImportationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs.importations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsImportations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.catalogs.importations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsImportationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.catalogs.importations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs.importations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}', params] as const
}

export function useGetV2UserCatalogsStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdAutoImportKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport', params] as const
}

export function useGetV2UserCatalogsStoreIdAutoImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdAutoImportKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs(params).autoImport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdAutoImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdAutoImportKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs(params).autoImport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2UserCatalogsStoreIdAutoImportKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport', 'DELETE'] as const
}

export function useDeleteV2UserCatalogsStoreIdAutoImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UserCatalogsStoreIdAutoImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['autoImport']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .autoImport.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdAutoImportActivateKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/activate', 'POST'] as const
}

export function usePostV2UserCatalogsStoreIdAutoImportActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdAutoImportActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['autoImport']['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .autoImport.activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdAutoImportPauseKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/pause', 'POST'] as const
}

export function usePostV2UserCatalogsStoreIdAutoImportPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdAutoImportPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['autoImport']['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .autoImport.pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdAutoImportResumeKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/resume', 'POST'] as const
}

export function usePostV2UserCatalogsStoreIdAutoImportResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdAutoImportResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['autoImport']['resume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .autoImport.resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdAutoImportSchedulingIntervalKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/scheduling/interval', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['interval']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['interval']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdAutoImportSchedulingIntervalKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['interval']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['scheduling']['interval']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .autoImport.scheduling.interval.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdAutoImportSchedulingSchedulesKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/scheduling/schedules', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdAutoImportSchedulingSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .autoImport.scheduling.schedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdAutoImportStartKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/autoImport/start', 'POST'] as const
}

export function usePostV2UserCatalogsStoreIdAutoImportStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdAutoImportStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['autoImport']['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .autoImport.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdCatalogColumnsKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/catalogColumns', params] as const
}

export function useGetV2UserCatalogsStoreIdCatalogColumns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdCatalogColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .catalogColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdCatalogColumns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdCatalogColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .catalogColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/catalogColumns/{columnId}/rename', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>['rename']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>['rename']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>['rename']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['catalogColumns']>['rename']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .catalogColumns(params2)
          .rename.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdCategoriesKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/categories', params] as const
}

export function useGetV2UserCatalogsStoreIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdCustomColumnsKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns', params] as const
}

export function useGetV2UserCatalogsStoreIdCustomColumns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdCustomColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .customColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdCustomColumns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdCustomColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .customColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdCustomColumnsComputeExpressionKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/computeExpression', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdCustomColumnsComputeExpressionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['customColumns']['computeExpression']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                typeof client.v2.user.catalogs
              >['customColumns']['computeExpression']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.user.catalogs
              >['customColumns']['computeExpression']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .customColumns.computeExpression.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2UserCatalogsStoreIdCustomColumnsColumnIdKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/{columnId}', 'PUT'] as const
}

export function usePutV2UserCatalogsStoreIdCustomColumnsColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserCatalogsStoreIdCustomColumnsColumnIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .customColumns(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2UserCatalogsStoreIdCustomColumnsColumnIdKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/{columnId}', 'DELETE'] as const
}

export function useDeleteV2UserCatalogsStoreIdCustomColumnsColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UserCatalogsStoreIdCustomColumnsColumnIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .customColumns(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionKey(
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

export function useGetV2UserCatalogsStoreIdCustomColumnsColumnIdExpression<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .customColumns(params2)
          .expression.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdCustomColumnsColumnIdExpression<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['expression']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .customColumns(params2)
          .expression.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/{columnId}/expression', 'PUT'] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .customColumns(params2)
          .expression.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdCustomColumnsColumnIdRenameKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/customColumns/{columnId}/rename', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['customColumns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['rename']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['rename']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdCustomColumnsColumnIdRenameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['rename']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['customColumns']>['rename']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .customColumns(params2)
          .rename.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdImportationsKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/importations', params] as const
}

export function useGetV2UserCatalogsStoreIdImportations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdImportations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsStartKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/importations/start', 'POST'] as const
}

export function usePostV2UserCatalogsStoreIdImportationsStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdImportationsStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['importations']['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdImportationsExecutionIdKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/importations/{executionId}', params, params2] as const
}

export function useGetV2UserCatalogsStoreIdImportationsExecutionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdImportationsExecutionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCancelKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/importations/{executionId}/cancel', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdImportationsExecutionIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['cancel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsKey(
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

export function useGetV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumns<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['importations']
      >['catalogColumns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .catalogColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumns<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['importations']
      >['catalogColumns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .catalogColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .catalogColumns(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/ignore',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .catalogColumns(params3)
          .ignore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/map',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .catalogColumns(params3)
          .map.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/reattend',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .catalogColumns(params3)
          .reattend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/unmap',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['catalogColumns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .catalogColumns(params3)
          .unmap.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/importations/{executionId}/commit', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['commit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['commit']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.user.catalogs>['importations']
              >['commit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .commit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/commitColumns',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .commitColumns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/configureRemainingCatalogColumns',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .configureRemainingCatalogColumns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsKey(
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

export function useGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumns<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .customColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumns<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .customColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .customColumns(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .customColumns(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionKey(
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

export function useGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpression<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
      >['expression']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .customColumns(params3)
          .expression.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpression<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
      >['expression']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .customColumns(params3)
          .expression.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/map',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .customColumns(params3)
          .map.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/unmap',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['customColumns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .customColumns(params3)
          .unmap.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexKey(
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

export function useGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .productSamples(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .productSamples(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdKey(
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

export function useGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['customColumns']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .productSamples(params3)
          .customColumns(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['productSamples']
        >['customColumns']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .productSamples(params3)
          .customColumns(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdImportationsExecutionIdProductsListKey() {
  return [
    'v2',
    '/v2/user/catalogs/{storeId}/importations/{executionId}/products/list',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['importations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdImportationsExecutionIdProductsListKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .products.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdImportationsExecutionIdReportKey(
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

export function useGetV2UserCatalogsStoreIdImportationsExecutionIdReport<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdReportKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdImportationsExecutionIdReport<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdReportKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.catalogs>['importations']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionKey(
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

export function useGetV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgression<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['importations']
      >['technicalProgression']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .technicalProgression.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgression<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.catalogs>['importations']
      >['technicalProgression']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .importations(params2)
          .technicalProgression.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdInputConfigurationKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/inputConfiguration', params] as const
}

export function useGetV2UserCatalogsStoreIdInputConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdInputConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .inputConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdInputConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdInputConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['inputConfiguration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .inputConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdProductsKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/catalogs/{storeId}/products', params, keyArgs] as const
}

export function useGetV2UserCatalogsStoreIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.catalogs(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCatalogsStoreIdProductsListKey() {
  return ['v2', '/v2/user/catalogs/{storeId}/products/list', 'POST'] as const
}

export function usePostV2UserCatalogsStoreIdProductsList<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCatalogsStoreIdProductsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.catalogs>['products']['list']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .products.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdProductsRandomKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/products/random', params] as const
}

export function useGetV2UserCatalogsStoreIdProductsRandom<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdProductsRandomKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .products.random.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdProductsRandom<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdProductsRandomKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']['random']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .products.random.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCatalogsStoreIdProductsProductIdKey(
  params: Parameters<typeof client.v2.user.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.catalogs>['products']>[0],
) {
  return ['v2', '/v2/user/catalogs/{storeId}/products/{productId}', params, params2] as const
}

export function useGetV2UserCatalogsStoreIdProductsProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdProductsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .products(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCatalogsStoreIdProductsProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCatalogsStoreIdProductsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.user.catalogs>['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .catalogs(params)
          .products(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsIndexKey(
  options?: Parameters<typeof client.v2.user.channelCatalogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/channelCatalogs/', keyArgs] as const
}

export function useGetV2UserChannelCatalogsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.channelCatalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channelCatalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.channelCatalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.channelCatalogs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channelCatalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsIndexKey() {
  return ['v2', '/v2/user/channelCatalogs/', 'POST'] as const
}

export function usePostV2UserChannelCatalogsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channelCatalogs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.channelCatalogs.post>[0]
      options?: Parameters<typeof client.v2.user.channelCatalogs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserChannelCatalogsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.channelCatalogs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.channelCatalogs.post>[0]
        options?: Parameters<typeof client.v2.user.channelCatalogs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.channelCatalogs.post>[0]
            options?: Parameters<typeof client.v2.user.channelCatalogs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.channelCatalogs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsFilterOperatorsKey() {
  return ['v2', '/v2/user/channelCatalogs/filterOperators'] as const
}

export function useGetV2UserChannelCatalogsFilterOperators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.channelCatalogs.filterOperators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsFilterOperatorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.channelCatalogs.filterOperators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsFilterOperators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.channelCatalogs.filterOperators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsFilterOperatorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.channelCatalogs.filterOperators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.channelCatalogs.filterOperators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsProductsKey() {
  return ['v2', '/v2/user/channelCatalogs/products', 'POST'] as const
}

export function usePostV2UserChannelCatalogsProducts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.channelCatalogs.products.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.channelCatalogs.products.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.channelCatalogs.products.post>[0]
      options?: Parameters<typeof client.v2.user.channelCatalogs.products.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserChannelCatalogsProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.channelCatalogs.products.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.channelCatalogs.products.post>[0]
        options?: Parameters<typeof client.v2.user.channelCatalogs.products.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.channelCatalogs.products.post>[0]
            options?: Parameters<typeof client.v2.user.channelCatalogs.products.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.channelCatalogs.products.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsChannelCatalogIdKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}', params] as const
}

export function useGetV2UserChannelCatalogsChannelCatalogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channelCatalogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsChannelCatalogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channelCatalogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2UserChannelCatalogsChannelCatalogIdKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}', 'DELETE'] as const
}

export function useDeleteV2UserChannelCatalogsChannelCatalogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UserChannelCatalogsChannelCatalogIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsChannelCatalogIdCategoriesKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/categories', params] as const
}

export function useGetV2UserChannelCatalogsChannelCatalogIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsChannelCatalogIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/categories/configure', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['categories']['configure']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .categories.configure.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/categories/disableMapping',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['disableMapping']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['disableMapping']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['disableMapping']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['disableMapping']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .categories.disableMapping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/categories/reenableMapping',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['reenableMapping']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['reenableMapping']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['reenableMapping']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['categories']['reenableMapping']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .categories.reenableMapping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2UserChannelCatalogsChannelCatalogIdColumnMappingsKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/columnMappings', 'PUT'] as const
}

export function usePutV2UserChannelCatalogsChannelCatalogIdColumnMappings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserChannelCatalogsChannelCatalogIdColumnMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['columnMappings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .columnMappings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdDisableKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/disable', 'POST'] as const
}

export function usePostV2UserChannelCatalogsChannelCatalogIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdEnableKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/enable', 'POST'] as const
}

export function usePostV2UserChannelCatalogsChannelCatalogIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsChannelCatalogIdExclusionFiltersKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/exclusionFilters', params] as const
}

export function useGetV2UserChannelCatalogsChannelCatalogIdExclusionFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdExclusionFiltersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .exclusionFilters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsChannelCatalogIdExclusionFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdExclusionFiltersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .exclusionFilters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UserChannelCatalogsChannelCatalogIdExclusionFiltersKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/exclusionFilters', 'PUT'] as const
}

export function usePutV2UserChannelCatalogsChannelCatalogIdExclusionFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserChannelCatalogsChannelCatalogIdExclusionFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['exclusionFilters']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .exclusionFilters.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsChannelCatalogIdExportationsCacheKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/exportations/cache', params] as const
}

export function useGetV2UserChannelCatalogsChannelCatalogIdExportationsCache<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdExportationsCacheKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .exportations.cache.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsChannelCatalogIdExportationsCache<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdExportationsCacheKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['cache']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .exportations.cache.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/exportations/cache/clear',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .exportations.cache.clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsChannelCatalogIdExportationsHistoryKey(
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

export function useGetV2UserChannelCatalogsChannelCatalogIdExportationsHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdExportationsHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .exportations.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsChannelCatalogIdExportationsHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdExportationsHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['exportations']['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .exportations.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/products', 'POST'] as const
}

export function usePostV2UserChannelCatalogsChannelCatalogIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsChannelCatalogIdProductsCountersKey(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/products/counters', params] as const
}

export function useGetV2UserChannelCatalogsChannelCatalogIdProductsCounters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdProductsCountersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products.counters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsChannelCatalogIdProductsCounters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdProductsCountersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']['counters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products.counters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsExportKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/products/export', 'POST'] as const
}

export function usePostV2UserChannelCatalogsChannelCatalogIdProductsExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdProductsExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['products']['export']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products.export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsChannelCatalogIdProductsProductIdKey(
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

export function useGetV2UserChannelCatalogsChannelCatalogIdProductsProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdProductsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsChannelCatalogIdProductsProductId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdProductsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/disable',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products(params2)
          .disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products(params2)
          .overrides.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyKey(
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

export function useGetV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['products']
      >['overrides']['copy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products(params2)
          .overrides.copy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.channelCatalogs>['products']
      >['overrides']['copy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products(params2)
          .overrides.copy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/copy',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products(params2)
          .overrides.copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/{channelColumnId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['products']>['overrides']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.channelCatalogs>['products']
                >['overrides']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.user.channelCatalogs>['products']
                >['overrides']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products(params2)
          .overrides(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableKey() {
  return [
    'v2',
    '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/reenable',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.channelCatalogs>['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .products(params2)
          .reenable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2UserChannelCatalogsChannelCatalogIdSettingsCostKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/settings/cost', 'PUT'] as const
}

export function usePutV2UserChannelCatalogsChannelCatalogIdSettingsCost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserChannelCatalogsChannelCatalogIdSettingsCostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['settings']['cost']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .settings.cost.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2UserChannelCatalogsChannelCatalogIdSettingsGeneralKey() {
  return ['v2', '/v2/user/channelCatalogs/{channelCatalogId}/settings/general', 'PUT'] as const
}

export function usePutV2UserChannelCatalogsChannelCatalogIdSettingsGeneral<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserChannelCatalogsChannelCatalogIdSettingsGeneralKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.channelCatalogs>['settings']['general']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channelCatalogs(params)
          .settings.general.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserChannelsIndexKey(
  options: Parameters<typeof client.v2.user.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/channels/', keyArgs] as const
}

export function useGetV2UserChannelsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channels.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.user.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.channels.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.user.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.user.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserChannelsChannelIdKey(
  params: Parameters<typeof client.v2.user.channels>[0],
) {
  return ['v2', '/v2/user/channels/{channelId}', params] as const
}

export function useGetV2UserChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserChannelsChannelIdCategoriesKey(
  params: Parameters<typeof client.v2.user.channels>[0],
) {
  return ['v2', '/v2/user/channels/{channelId}/categories', params] as const
}

export function useGetV2UserChannelsChannelIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.user.channels>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelsChannelIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channels(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserChannelsChannelIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.user.channels>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserChannelsChannelIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.channels(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserChannelsChannelIdColumnsKey() {
  return ['v2', '/v2/user/channels/{channelId}/columns', 'POST'] as const
}

export function usePostV2UserChannelsChannelIdColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['columns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['columns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserChannelsChannelIdColumnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.channels>['columns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.user.channels>['columns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user
          .channels(params)
          .columns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerIndexKey() {
  return ['v2', '/v2/user/customer/'] as const
}

export function useGetV2UserCustomerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.user.customer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCustomerAccountKey() {
  return ['v2', '/v2/user/customer/account'] as const
}

export function useGetV2UserCustomerAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerAccountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerAccountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCustomerAccountActivateKey() {
  return ['v2', '/v2/user/customer/account/activate', 'POST'] as const
}

export function usePostV2UserCustomerAccountActivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.activate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.activate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.account.activate.post>[0]
      options?: Parameters<typeof client.v2.user.customer.account.activate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerAccountActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.activate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.account.activate.post>[0]
        options?: Parameters<typeof client.v2.user.customer.account.activate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.account.activate.post>[0]
            options?: Parameters<typeof client.v2.user.customer.account.activate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.account.activate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCustomerAccountChangeEmailKey() {
  return ['v2', '/v2/user/customer/account/changeEmail', 'POST'] as const
}

export function usePostV2UserCustomerAccountChangeEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.changeEmail.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.changeEmail.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[0]
      options?: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerAccountChangeEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.changeEmail.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[0]
        options?: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[0]
            options?: Parameters<typeof client.v2.user.customer.account.changeEmail.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.account.changeEmail.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCustomerAccountChangePasswordKey() {
  return ['v2', '/v2/user/customer/account/changePassword', 'POST'] as const
}

export function usePostV2UserCustomerAccountChangePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.changePassword.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.changePassword.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.account.changePassword.post>[0]
      options?: Parameters<typeof client.v2.user.customer.account.changePassword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerAccountChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.changePassword.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.account.changePassword.post>[0]
        options?: Parameters<typeof client.v2.user.customer.account.changePassword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.account.changePassword.post>[0]
            options?: Parameters<typeof client.v2.user.customer.account.changePassword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.account.changePassword.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2UserCustomerAccountCompanyInfoKey() {
  return ['v2', '/v2/user/customer/account/companyInfo', 'PUT'] as const
}

export function usePutV2UserCustomerAccountCompanyInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.companyInfo.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.companyInfo.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[0]
      options?: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserCustomerAccountCompanyInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.companyInfo.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[0]
        options?: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[0]
            options?: Parameters<typeof client.v2.user.customer.account.companyInfo.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.account.companyInfo.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerAccountCreditCardInfoKey() {
  return ['v2', '/v2/user/customer/account/creditCardInfo'] as const
}

export function useGetV2UserCustomerAccountCreditCardInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerAccountCreditCardInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.customer.account.creditCardInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerAccountCreditCardInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerAccountCreditCardInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.customer.account.creditCardInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UserCustomerAccountCreditCardInfoKey() {
  return ['v2', '/v2/user/customer/account/creditCardInfo', 'PUT'] as const
}

export function usePutV2UserCustomerAccountCreditCardInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[0]
      options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserCustomerAccountCreditCardInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.creditCardInfo.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[0]
        options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[0]
            options?: Parameters<typeof client.v2.user.customer.account.creditCardInfo.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.account.creditCardInfo.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2UserCustomerAccountPersonalInfoKey() {
  return ['v2', '/v2/user/customer/account/personalInfo', 'PUT'] as const
}

export function usePutV2UserCustomerAccountPersonalInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.personalInfo.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.personalInfo.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[0]
      options?: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserCustomerAccountPersonalInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.personalInfo.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[0]
        options?: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[0]
            options?: Parameters<typeof client.v2.user.customer.account.personalInfo.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.account.personalInfo.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerAccountProfilePictureInfoKey() {
  return ['v2', '/v2/user/customer/account/profilePictureInfo'] as const
}

export function useGetV2UserCustomerAccountProfilePictureInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerAccountProfilePictureInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.customer.account.profilePictureInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerAccountProfilePictureInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerAccountProfilePictureInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.customer.account.profilePictureInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UserCustomerAccountProfilePictureInfoKey() {
  return ['v2', '/v2/user/customer/account/profilePictureInfo', 'PUT'] as const
}

export function usePutV2UserCustomerAccountProfilePictureInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[0]
      options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserCustomerAccountProfilePictureInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.profilePictureInfo.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[0]
        options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[0]
            options?: Parameters<typeof client.v2.user.customer.account.profilePictureInfo.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.account.profilePictureInfo.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCustomerAccountResendEmailActivationKey() {
  return ['v2', '/v2/user/customer/account/resendEmailActivation', 'POST'] as const
}

export function usePostV2UserCustomerAccountResendEmailActivation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.account.resendEmailActivation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.account.resendEmailActivation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.user.customer.account.resendEmailActivation.post>[0]
      options?: Parameters<typeof client.v2.user.customer.account.resendEmailActivation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerAccountResendEmailActivationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.account.resendEmailActivation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.user.customer.account.resendEmailActivation.post>[0]
        options?: Parameters<typeof client.v2.user.customer.account.resendEmailActivation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.user.customer.account.resendEmailActivation.post>[0]
            options?: Parameters<
              typeof client.v2.user.customer.account.resendEmailActivation.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.account.resendEmailActivation.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerBillingPeriodsKey() {
  return ['v2', '/v2/user/customer/billingPeriods'] as const
}

export function useGetV2UserCustomerBillingPeriods<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.billingPeriods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerBillingPeriodsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.billingPeriods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerBillingPeriods<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.billingPeriods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerBillingPeriodsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.billingPeriods.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.billingPeriods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCustomerContractsKey() {
  return ['v2', '/v2/user/customer/contracts'] as const
}

export function useGetV2UserCustomerContracts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.contracts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerContractsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.contracts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerContracts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.contracts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerContractsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.contracts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.contracts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCustomerContractsKey() {
  return ['v2', '/v2/user/customer/contracts', 'POST'] as const
}

export function usePostV2UserCustomerContracts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.contracts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.contracts.post>[0]
      options?: Parameters<typeof client.v2.user.customer.contracts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerContractsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.contracts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.contracts.post>[0]
        options?: Parameters<typeof client.v2.user.customer.contracts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.contracts.post>[0]
            options?: Parameters<typeof client.v2.user.customer.contracts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.contracts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCustomerContractsCurrentDisableAutoRenewalKey() {
  return ['v2', '/v2/user/customer/contracts/current/disableAutoRenewal', 'POST'] as const
}

export function usePostV2UserCustomerContractsCurrentDisableAutoRenewal<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post>[0]
      options?: Parameters<
        typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerContractsCurrentDisableAutoRenewalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post
        >[0]
        options?: Parameters<
          typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post
            >[0]
            options?: Parameters<
              typeof client.v2.user.customer.contracts.current.disableAutoRenewal.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v2.user.customer.contracts.current.disableAutoRenewal.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCustomerContractsCurrentReenableAutoRenewalKey() {
  return ['v2', '/v2/user/customer/contracts/current/reenableAutoRenewal', 'POST'] as const
}

export function usePostV2UserCustomerContractsCurrentReenableAutoRenewal<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
      >[0]
      options?: Parameters<
        typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerContractsCurrentReenableAutoRenewalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
        >[0]
        options?: Parameters<
          typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
            >[0]
            options?: Parameters<
              typeof client.v2.user.customer.contracts.current.reenableAutoRenewal.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v2.user.customer.contracts.current.reenableAutoRenewal.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2UserCustomerContractsNextKey() {
  return ['v2', '/v2/user/customer/contracts/next', 'DELETE'] as const
}

export function useDeleteV2UserCustomerContractsNext<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.contracts.next.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.contracts.next.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[0]
      options?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UserCustomerContractsNextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.contracts.next.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[0]
        options?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[0]
            options?: Parameters<typeof client.v2.user.customer.contracts.next.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.contracts.next.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerFriendsUserIdKey(
  params: Parameters<typeof client.v2.user.customer.friends>[0],
) {
  return ['v2', '/v2/user/customer/friends/{userId}', params] as const
}

export function useGetV2UserCustomerFriendsUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.friends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.friends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerFriendsUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.friends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerFriendsUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.friends>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.friends>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerFriendsUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.friends>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.friends(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCustomerInvoicesKey() {
  return ['v2', '/v2/user/customer/invoices'] as const
}

export function useGetV2UserCustomerInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerInvoicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerInvoicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCustomerOffersKey() {
  return ['v2', '/v2/user/customer/offers'] as const
}

export function useGetV2UserCustomerOffers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.offers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerOffersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.offers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerOffers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.offers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerOffersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.offers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.offers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCustomerOffersKey() {
  return ['v2', '/v2/user/customer/offers', 'POST'] as const
}

export function usePostV2UserCustomerOffers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.offers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.offers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.offers.post>[0]
      options?: Parameters<typeof client.v2.user.customer.offers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerOffersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.offers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.offers.post>[0]
        options?: Parameters<typeof client.v2.user.customer.offers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.offers.post>[0]
            options?: Parameters<typeof client.v2.user.customer.offers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.offers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserCustomerSecurityLogoutKey() {
  return ['v2', '/v2/user/customer/security/logout', 'POST'] as const
}

export function usePostV2UserCustomerSecurityLogout<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.security.logout.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.security.logout.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.user.customer.security.logout.post>[0]
      options?: Parameters<typeof client.v2.user.customer.security.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerSecurityLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.security.logout.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.user.customer.security.logout.post>[0]
        options?: Parameters<typeof client.v2.user.customer.security.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.user.customer.security.logout.post>[0]
            options?: Parameters<typeof client.v2.user.customer.security.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.security.logout.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerStoresKey() {
  return ['v2', '/v2/user/customer/stores'] as const
}

export function useGetV2UserCustomerStores<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.stores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerStores<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.stores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.stores.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCustomerStoresKey() {
  return ['v2', '/v2/user/customer/stores', 'POST'] as const
}

export function usePostV2UserCustomerStores<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.customer.stores.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.stores.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.customer.stores.post>[0]
      options?: Parameters<typeof client.v2.user.customer.stores.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerStoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.stores.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.customer.stores.post>[0]
        options?: Parameters<typeof client.v2.user.customer.stores.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.customer.stores.post>[0]
            options?: Parameters<typeof client.v2.user.customer.stores.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer.stores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerStoresStoreIdKey(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
) {
  return ['v2', '/v2/user/customer/stores/{storeId}', params] as const
}

export function useGetV2UserCustomerStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.stores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.stores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2UserCustomerStoresStoreIdKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}', 'DELETE'] as const
}

export function useDeleteV2UserCustomerStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UserCustomerStoresStoreIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2UserCustomerStoresStoreIdKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}', 'PATCH'] as const
}

export function usePatchV2UserCustomerStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2UserCustomerStoresStoreIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerStoresStoreIdAlertsKey(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
) {
  return ['v2', '/v2/user/customer/stores/{storeId}/alerts', params] as const
}

export function useGetV2UserCustomerStoresStoreIdAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresStoreIdAlertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerStoresStoreIdAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresStoreIdAlertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCustomerStoresStoreIdAlertsKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}/alerts', 'POST'] as const
}

export function usePostV2UserCustomerStoresStoreIdAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerStoresStoreIdAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.customer.stores>['alerts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .alerts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerStoresStoreIdRightsKey(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
) {
  return ['v2', '/v2/user/customer/stores/{storeId}/rights', params] as const
}

export function useGetV2UserCustomerStoresStoreIdRights<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresStoreIdRightsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .rights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerStoresStoreIdRights<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresStoreIdRightsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['rights']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .rights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserCustomerStoresStoreIdSharesKey(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
) {
  return ['v2', '/v2/user/customer/stores/{storeId}/shares', params] as const
}

export function useGetV2UserCustomerStoresStoreIdShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresStoreIdSharesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerStoresStoreIdShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerStoresStoreIdSharesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserCustomerStoresStoreIdSharesKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}/shares', 'POST'] as const
}

export function usePostV2UserCustomerStoresStoreIdShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserCustomerStoresStoreIdSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.customer.stores>['shares']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .shares.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2UserCustomerStoresStoreIdSharesUserIdKey() {
  return ['v2', '/v2/user/customer/stores/{storeId}/shares/{userId}', 'DELETE'] as const
}

export function useDeleteV2UserCustomerStoresStoreIdSharesUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.customer.stores>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.customer.stores>['shares']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UserCustomerStoresStoreIdSharesUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.user.customer.stores>['shares']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.customer
          .stores(params)
          .shares(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserCustomerZendeskTokenKey() {
  return ['v2', '/v2/user/customer/zendeskToken'] as const
}

export function useGetV2UserCustomerZendeskToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.zendeskToken.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerZendeskTokenKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.zendeskToken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserCustomerZendeskToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.customer.zendeskToken.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserCustomerZendeskTokenKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.customer.zendeskToken.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.customer.zendeskToken.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserLegacyTrackingChannelCatalogsIndexKey(
  options?: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/legacyTracking/channelCatalogs/', keyArgs] as const
}

export function useGetV2UserLegacyTrackingChannelCatalogsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserLegacyTrackingChannelCatalogsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.legacyTracking.channelCatalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserLegacyTrackingChannelCatalogsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserLegacyTrackingChannelCatalogsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.legacyTracking.channelCatalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserLegacyTrackingChannelCatalogsChannelCatalogIdKey(
  params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0],
) {
  return ['v2', '/v2/user/legacyTracking/channelCatalogs/{channelCatalogId}', params] as const
}

export function useGetV2UserLegacyTrackingChannelCatalogsChannelCatalogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserLegacyTrackingChannelCatalogsChannelCatalogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.legacyTracking
          .channelCatalogs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserLegacyTrackingChannelCatalogsChannelCatalogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserLegacyTrackingChannelCatalogsChannelCatalogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.legacyTracking
          .channelCatalogs(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateKey() {
  return [
    'v2',
    '/v2/user/legacyTracking/channelCatalogs/{channelCatalogId}/migrate',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.legacyTracking.channelCatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.legacyTracking.channelCatalogs>['migrate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.legacyTracking
          .channelCatalogs(params)
          .migrate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserLovIndexKey() {
  return ['v2', '/v2/user/lov/'] as const
}

export function useGetV2UserLovIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.lov.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.lov.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UserLovIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.lov.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserLovIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.lov.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.lov.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UserLovIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.user.lov.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.lov.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserLovListNameKey(params: Parameters<typeof client.v2.user.lov>[0]) {
  return ['v2', '/v2/user/lov/{listName}', params] as const
}

export function useGetV2UserLovListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.lov>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.lov>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserLovListNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.lov(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserLovListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.lov>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.user.lov>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserLovListNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.user.lov>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.lov(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserMarketplacesChannelcatalogsIndexKey(
  options?: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/marketplaces/channelcatalogs/', keyArgs] as const
}

export function useGetV2UserMarketplacesChannelcatalogsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesChannelcatalogsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.channelcatalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesChannelcatalogsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesChannelcatalogsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.channelcatalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryKey(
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

export function useGetV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
      >['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.channelcatalogs
          .publications(params)(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
      >['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.channelcatalogs
          .publications(params)(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishKey() {
  return [
    'v2',
    '/v2/user/marketplaces/channelcatalogs/publications/{marketplaceTechnicalCode}/{accountId}/publish',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs.publications>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.user.marketplaces.channelcatalogs.publications>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.channelcatalogs
          .publications(params)(params2)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesKey(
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

export function useGetV2UserMarketplacesChannelcatalogsChannelCatalogIdProperties<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .channelcatalogs(params)
          .properties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesChannelcatalogsChannelCatalogIdProperties<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['properties']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .channelcatalogs(params)
          .properties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsKey(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
) {
  return [
    'v2',
    '/v2/user/marketplaces/channelcatalogs/{channelCatalogId}/settings',
    params,
  ] as const
}

export function useGetV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .channelcatalogs(params)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .channelcatalogs(params)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsKey() {
  return [
    'v2',
    '/v2/user/marketplaces/channelcatalogs/{channelCatalogId}/settings',
    'POST',
  ] as const
}

export function usePostV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.channelcatalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.channelcatalogs>['settings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces
          .channelcatalogs(params)
          .settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersIndexKey() {
  return ['v2', '/v2/user/marketplaces/orders/'] as const
}

export function useGetV2UserMarketplacesOrdersIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersAutomaticTransitionsKey(
  options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/marketplaces/orders/automaticTransitions', keyArgs] as const
}

export function useGetV2UserMarketplacesOrdersAutomaticTransitions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersAutomaticTransitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.automaticTransitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersAutomaticTransitions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersAutomaticTransitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.automaticTransitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersAutomaticTransitionsKey() {
  return ['v2', '/v2/user/marketplaces/orders/automaticTransitions', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersAutomaticTransitions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersAutomaticTransitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>[0]
        options?: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.marketplaces.orders.automaticTransitions.post>[0]
            options?: Parameters<
              typeof client.v2.user.marketplaces.orders.automaticTransitions.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders.automaticTransitions.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/batches/changeOrders/{changeOrderType}',
    'POST',
  ] as const
}

export function usePostV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.batches.changeOrders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.orders.batches.changeOrders>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders.batches
          .changeOrders(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosKey() {
  return ['v2', '/v2/user/marketplaces/orders/batches/clearMerchantOrderInfos', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersBatchesClearMerchantOrderInfos<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
      >[0]
      options?: Parameters<
        typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
        >[0]
        options?: Parameters<
          typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
            >[0]
            options?: Parameters<
              typeof client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.batches.clearMerchantOrderInfos.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosKey() {
  return ['v2', '/v2/user/marketplaces/orders/batches/setMerchantOrderInfos', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersBatchesSetMerchantOrderInfos<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
      >[0]
      options?: Parameters<
        typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
        >[0]
        options?: Parameters<
          typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
            >[0]
            options?: Parameters<
              typeof client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.batches.setMerchantOrderInfos.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersExportationsKey(
  options: Parameters<typeof client.v2.user.marketplaces.orders.exportations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/marketplaces/orders/exportations', keyArgs] as const
}

export function useGetV2UserMarketplacesOrdersExportations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.user.marketplaces.orders.exportations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersExportationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.exportations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersExportations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.user.marketplaces.orders.exportations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersExportationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.exportations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersExportationsKey() {
  return ['v2', '/v2/user/marketplaces/orders/exportations', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersExportations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersExportationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.exportations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[0]
        options?: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[0]
            options?: Parameters<typeof client.v2.user.marketplaces.orders.exportations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders.exportations.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersHarvestKey() {
  return ['v2', '/v2/user/marketplaces/orders/harvest', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersHarvest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.harvest.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.harvest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersHarvestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.harvest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[0]
        options?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[0]
            options?: Parameters<typeof client.v2.user.marketplaces.orders.harvest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders.harvest.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersInvoicesGenerateKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/generate', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersInvoicesGenerate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.generate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.generate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[0]
      options: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersInvoicesGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.generate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[0]
        options: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[0]
            options: Parameters<typeof client.v2.user.marketplaces.orders.invoices.generate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders.invoices.generate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersInvoicesGetPdfInvoiceKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/getPdfInvoice', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersInvoicesGetPdfInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersInvoicesGetPdfInvoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post>[0]
        options?: Parameters<
          typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post
            >[0]
            options?: Parameters<
              typeof client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.invoices.getPdfInvoice.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersInvoicesSettingsDesignKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/design'] as const
}

export function useGetV2UserMarketplacesOrdersInvoicesSettingsDesign<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersInvoicesSettingsDesignKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.invoices.settings.design.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersInvoicesSettingsDesign<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersInvoicesSettingsDesignKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.invoices.settings.design.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UserMarketplacesOrdersInvoicesSettingsDesignKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/design', 'PUT'] as const
}

export function usePutV2UserMarketplacesOrdersInvoicesSettingsDesign<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>[0]
      options?: Parameters<
        typeof client.v2.user.marketplaces.orders.invoices.settings.design.put
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserMarketplacesOrdersInvoicesSettingsDesignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.design.put>[0]
        options?: Parameters<
          typeof client.v2.user.marketplaces.orders.invoices.settings.design.put
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v2.user.marketplaces.orders.invoices.settings.design.put
            >[0]
            options?: Parameters<
              typeof client.v2.user.marketplaces.orders.invoices.settings.design.put
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.invoices.settings.design.put(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/design/preview', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersInvoicesSettingsDesignPreview<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
      >[0]
      options: Parameters<
        typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
        >[0]
        options: Parameters<
          typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
            >[0]
            options: Parameters<
              typeof client.v2.user.marketplaces.orders.invoices.settings.design.preview.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.invoices.settings.design.preview.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersInvoicesSettingsGeneralKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/general'] as const
}

export function useGetV2UserMarketplacesOrdersInvoicesSettingsGeneral<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersInvoicesSettingsGeneralKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.invoices.settings.general.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersInvoicesSettingsGeneral<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersInvoicesSettingsGeneralKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.invoices.settings.general.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UserMarketplacesOrdersInvoicesSettingsGeneralKey() {
  return ['v2', '/v2/user/marketplaces/orders/invoices/settings/general', 'PUT'] as const
}

export function usePutV2UserMarketplacesOrdersInvoicesSettingsGeneral<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>[0]
      options?: Parameters<
        typeof client.v2.user.marketplaces.orders.invoices.settings.general.put
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UserMarketplacesOrdersInvoicesSettingsGeneralKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.marketplaces.orders.invoices.settings.general.put>[0]
        options?: Parameters<
          typeof client.v2.user.marketplaces.orders.invoices.settings.general.put
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v2.user.marketplaces.orders.invoices.settings.general.put
            >[0]
            options?: Parameters<
              typeof client.v2.user.marketplaces.orders.invoices.settings.general.put
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.invoices.settings.general.put(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/invoices/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderUUID}/generate',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .invoices(params)(params2)(params3)
          .generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/invoices/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderUUID}/preview',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.invoices>>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .invoices(params)(params2)(params3)
          .preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersListFullKey() {
  return ['v2', '/v2/user/marketplaces/orders/list/full', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersListFull<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.full.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.full.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[0]
      options: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersListFullKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.full.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[0]
        options: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[0]
            options: Parameters<typeof client.v2.user.marketplaces.orders.list.full.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders.list.full.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersListLightKey() {
  return ['v2', '/v2/user/marketplaces/orders/list/light', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersListLight<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.light.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.light.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[0]
      options?: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersListLightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.list.light.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[0]
        options?: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[0]
            options?: Parameters<typeof client.v2.user.marketplaces.orders.list.light.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders.list.light.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersStatusKey(
  options?: Parameters<typeof client.v2.user.marketplaces.orders.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/user/marketplaces/orders/status', keyArgs] as const
}

export function useGetV2UserMarketplacesOrdersStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.orders.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.orders.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersSubscriptionsIndexKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/'] as const
}

export function useGetV2UserMarketplacesOrdersSubscriptionsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersSubscriptionsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersSubscriptionsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersSubscriptionsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.user.marketplaces.orders.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersSubscriptionsIdKey(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
) {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}', params] as const
}

export function useGetV2UserMarketplacesOrdersSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersSubscriptionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersSubscriptionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .subscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}', 'POST'] as const
}

export function usePostV2UserMarketplacesOrdersSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersSubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .subscriptions(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2UserMarketplacesOrdersSubscriptionsIdKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}', 'DELETE'] as const
}

export function useDeleteV2UserMarketplacesOrdersSubscriptionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2UserMarketplacesOrdersSubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdActivateKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}/activate', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersSubscriptionsIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['activate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                typeof client.v2.user.marketplaces.orders.subscriptions
              >['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.user.marketplaces.orders.subscriptions
              >['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .subscriptions(params)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdDeactivateKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}/deactivate', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['deactivate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersSubscriptionsIdDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['deactivate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .subscriptions(params)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersSubscriptionsIdReportingKey(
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

export function useGetV2UserMarketplacesOrdersSubscriptionsIdReporting<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersSubscriptionsIdReportingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .subscriptions(params)
          .reporting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersSubscriptionsIdReporting<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersSubscriptionsIdReportingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['reporting']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .subscriptions(params)
          .reporting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersSubscriptionsIdRetryKey() {
  return ['v2', '/v2/user/marketplaces/orders/subscriptions/{id}/retry', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2UserMarketplacesOrdersSubscriptionsIdRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.user.marketplaces.orders.subscriptions>['retry']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces.orders
          .subscriptions(params)
          .retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(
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

export function useGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(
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

export function useHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/clearMerchantOrderInfo',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)
          .clearMerchantOrderInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/harvest',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)
          .harvest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryKey(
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

export function useGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
      >['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>
      >['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/setMerchantOrderInfo',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)
          .setMerchantOrderInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeKey() {
  return [
    'v2',
    '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/{changeOrderType}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v2.user.marketplaces.orders>[0],
  params2: Parameters<ReturnType<typeof client.v2.user.marketplaces.orders>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.user.marketplaces.orders>>>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.user.marketplaces
          .orders(params)(params2)(params3)(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
