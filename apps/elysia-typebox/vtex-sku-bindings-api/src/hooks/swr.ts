import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCatalogKey() {
  return ['catalog'] as const
}

export function getSkuBindingKey() {
  return ['sku-binding'] as const
}

export function getGetCatalogPvtSkusellersSkuIdKey(
  params: Parameters<typeof client.catalog.pvt.skusellers>[0],
) {
  return ['catalog', '/catalog/pvt/skusellers/{skuId}', params] as const
}

export function useGetCatalogPvtSkusellersSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.pvt.skusellers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.catalog.pvt.skusellers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogPvtSkusellersSkuIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog.pvt.skusellers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogPvtSkusellersSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.pvt.skusellers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.catalog.pvt.skusellers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogPvtSkusellersSkuIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog.pvt.skusellers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdKey() {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/activate/{sellerId}/{skuSellerId}',
    'POST',
  ] as const
}

export function usePostSkuBindingPvtSkusellerActivateSellerIdSkuSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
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
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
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
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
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
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sku-binding'].pvt.skuseller
          .activate(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSkuBindingPvtSkusellerAdminKey(
  options: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sku-binding', '/sku-binding/pvt/skuseller/admin', keyArgs] as const
}

export function useGetSkuBindingPvtSkusellerAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSkuBindingPvtSkusellerAdminKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSkuBindingPvtSkusellerAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSkuBindingPvtSkusellerAdminKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdKey() {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/changenotification/{sellerId}/{sellerSkuId}',
    'POST',
  ] as const
}

export function usePostSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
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
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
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
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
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
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sku-binding'].pvt.skuseller
          .changenotification(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSkuBindingPvtSkusellerChangenotificationSkuIdKey() {
  return ['sku-binding', '/sku-binding/pvt/skuseller/changenotification/{skuId}', 'POST'] as const
}

export function usePostSkuBindingPvtSkusellerChangenotificationSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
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
            (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSkuBindingPvtSkusellerChangenotificationSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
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
            (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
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
                (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sku-binding'].pvt.skuseller
          .changenotification(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdKey() {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/inactivate/{sellerId}/{skuSellerId}',
    'POST',
  ] as const
}

export function usePostSkuBindingPvtSkusellerInactivateSellerIdSkuSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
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
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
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
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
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
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sku-binding'].pvt.skuseller
          .inactivate(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSkuBindingPvtSkusellerInsertionKey() {
  return ['sku-binding', '/sku-binding/pvt/skuseller/insertion', 'POST'] as const
}

export function usePostSkuBindingPvtSkusellerInsertion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>[0]
      options: Parameters<
        (typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSkuBindingPvtSkusellerInsertionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>[0]
        options: Parameters<
          (typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']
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
              (typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']
            >[0]
            options: Parameters<
              (typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.insertion.post(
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

export function getGetSkuBindingPvtSkusellerListBysellerIdSellerIdKey(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>[0],
) {
  return ['sku-binding', '/sku-binding/pvt/skuseller/list/bysellerId/{sellerId}', params] as const
}

export function useGetSkuBindingPvtSkusellerListBysellerIdSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSkuBindingPvtSkusellerListBysellerIdSellerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.list
          .bysellerId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSkuBindingPvtSkusellerListBysellerIdSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSkuBindingPvtSkusellerListBysellerIdSellerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.list
          .bysellerId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSkuBindingPvtSkusellerPagedSelleridSellerIdKey(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>[0],
  options: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/paged/sellerid/{sellerId}',
    params,
    keyArgs,
  ] as const
}

export function useGetSkuBindingPvtSkusellerPagedSelleridSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSkuBindingPvtSkusellerPagedSelleridSellerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.paged
          .sellerid(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSkuBindingPvtSkusellerPagedSelleridSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSkuBindingPvtSkusellerPagedSelleridSellerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.paged
          .sellerid(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdKey() {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/remove/{sellerId}/{sellerSkuId}',
    'POST',
  ] as const
}

export function usePostSkuBindingPvtSkusellerRemoveSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>[0],
  params2: Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>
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
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>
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
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>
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
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sku-binding'].pvt.skuseller
          .remove(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSkuBindingPvtSkusellerSellerIdSellerSkuIdKey(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0],
  params2: Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0],
) {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/{sellerId}/{sellerSkuId}',
    params,
    params2,
  ] as const
}

export function useGetSkuBindingPvtSkusellerSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0],
  params2: Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSkuBindingPvtSkusellerSellerIdSellerSkuIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sku-binding'].pvt
          .skuseller(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSkuBindingPvtSkusellerSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0],
  params2: Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSkuBindingPvtSkusellerSellerIdSellerSkuIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sku-binding'].pvt
          .skuseller(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSkuBindingPvtSkusellerSellerIdSellerSkuIdKey() {
  return ['sku-binding', '/sku-binding/pvt/skuseller/{sellerId}/{sellerSkuId}', 'PUT'] as const
}

export function usePutSkuBindingPvtSkusellerSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0],
  params2: Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSkuBindingPvtSkusellerSellerIdSellerSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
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
              ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sku-binding'].pvt
          .skuseller(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
