import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getNotificatorKey() {
  return ['notificator'] as const
}

export function getOfferManagerKey() {
  return ['offer-manager'] as const
}

export function getSellerRegisterKey() {
  return ['seller-register'] as const
}

export function getPostNotificatorSellerIdChangenotificationSkuIdInventoryKey() {
  return [
    'notificator',
    '/notificator/{sellerId}/changenotification/{skuId}/inventory',
    'POST',
  ] as const
}

export function usePostNotificatorSellerIdChangenotificationSkuIdInventory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['inventory']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificator>[0],
  params2: Parameters<ReturnType<typeof client.notificator>['changenotification']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.notificator>['changenotification']
            >['inventory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.notificator>['changenotification']
          >['inventory']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.notificator>['changenotification']
          >['inventory']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificatorSellerIdChangenotificationSkuIdInventoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.notificator>['changenotification']
            >['inventory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.notificator>['changenotification']
          >['inventory']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.notificator>['changenotification']
          >['inventory']['post']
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
                ReturnType<typeof client.notificator>['changenotification']
              >['inventory']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.notificator>['changenotification']
              >['inventory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notificator(params)
          .changenotification(params2)
          .inventory.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNotificatorSellerIdChangenotificationSkuIdPriceKey() {
  return [
    'notificator',
    '/notificator/{sellerId}/changenotification/{skuId}/price',
    'POST',
  ] as const
}

export function usePostNotificatorSellerIdChangenotificationSkuIdPrice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificator>[0],
  params2: Parameters<ReturnType<typeof client.notificator>['changenotification']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificatorSellerIdChangenotificationSkuIdPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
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
                ReturnType<typeof client.notificator>['changenotification']
              >['price']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.notificator>['changenotification']
              >['price']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .notificator(params)
          .changenotification(params2)
          .price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferManagerPvtOffersKey(
  options: Parameters<(typeof client)['offer-manager']['pvt']['offers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offer-manager', '/offer-manager/pvt/offers', keyArgs] as const
}

export function useGetOfferManagerPvtOffers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['offer-manager']['pvt']['offers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferManagerPvtOffersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['offer-manager'].pvt.offers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferManagerPvtOffers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['offer-manager']['pvt']['offers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferManagerPvtOffersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['offer-manager'].pvt.offers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferManagerPvtProductProductIdKey(
  params: Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  options: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offer-manager', '/offer-manager/pvt/product/{productId}', params, keyArgs] as const
}

export function useGetOfferManagerPvtProductProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferManagerPvtProductProductIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['offer-manager'].pvt.product(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferManagerPvtProductProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferManagerPvtProductProductIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['offer-manager'].pvt.product(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferManagerPvtProductProductIdSkuSkuIdKey(
  params: Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  params2: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'offer-manager',
    '/offer-manager/pvt/product/{productId}/sku/{skuId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetOfferManagerPvtProductProductIdSkuSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  params2: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferManagerPvtProductProductIdSkuSkuIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['offer-manager'].pvt
          .product(params)
          .sku(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferManagerPvtProductProductIdSkuSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  params2: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferManagerPvtProductProductIdSkuSkuIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['offer-manager'].pvt
          .product(params)
          .sku(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSellerRegisterPvtSellerLeadsKey(
  options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seller-register', '/seller-register/pvt/seller-leads', keyArgs] as const
}

export function useGetSellerRegisterPvtSellerLeads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellerLeadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['seller-register'].pvt['seller-leads'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSellerRegisterPvtSellerLeads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellerLeadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['seller-register'].pvt['seller-leads'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSellerRegisterPvtSellerLeadsKey() {
  return ['seller-register', '/seller-register/pvt/seller-leads', 'POST'] as const
}

export function usePostSellerRegisterPvtSellerLeads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['post']>[0]
      options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSellerRegisterPvtSellerLeadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['post']>[0]
        options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['post']>[0]
            options: Parameters<
              (typeof client)['seller-register']['pvt']['seller-leads']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt['seller-leads'].post(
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

export function getGetSellerRegisterPvtSellerLeadsSellerLeadIdKey(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'seller-register',
    '/seller-register/pvt/seller-leads/{sellerLeadId}',
    params,
    keyArgs,
  ] as const
}

export function useGetSellerRegisterPvtSellerLeadsSellerLeadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellerLeadsSellerLeadIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['seller-register'].pvt['seller-leads'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSellerRegisterPvtSellerLeadsSellerLeadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellerLeadsSellerLeadIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['seller-register'].pvt['seller-leads'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSellerRegisterPvtSellerLeadsSellerLeadIdKey() {
  return ['seller-register', '/seller-register/pvt/seller-leads/{sellerLeadId}', 'PUT'] as const
}

export function usePutSellerRegisterPvtSellerLeadsSellerLeadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSellerRegisterPvtSellerLeadsSellerLeadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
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
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt['seller-leads'](params).put(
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

export function getDeleteSellerRegisterPvtSellerLeadsSellerLeadIdKey() {
  return ['seller-register', '/seller-register/pvt/seller-leads/{sellerLeadId}', 'DELETE'] as const
}

export function useDeleteSellerRegisterPvtSellerLeadsSellerLeadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSellerRegisterPvtSellerLeadsSellerLeadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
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
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt['seller-leads'](params).delete(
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

export function getPutSellerRegisterPvtSellerLeadsSellerLeadIdSellerKey() {
  return [
    'seller-register',
    '/seller-register/pvt/seller-leads/{sellerLeadId}/seller',
    'PUT',
  ] as const
}

export function usePutSellerRegisterPvtSellerLeadsSellerLeadIdSeller<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSellerRegisterPvtSellerLeadsSellerLeadIdSellerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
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
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt['seller-leads'](
          params,
        ).seller.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSellerRegisterPvtSellerLeadsSellerLeadIdStatusKey() {
  return [
    'seller-register',
    '/seller-register/pvt/seller-leads/{sellerLeadId}/status',
    'PUT',
  ] as const
}

export function usePutSellerRegisterPvtSellerLeadsSellerLeadIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSellerRegisterPvtSellerLeadsSellerLeadIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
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
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt['seller-leads'](
          params,
        ).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSellerRegisterPvtSellersKey(
  options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seller-register', '/seller-register/pvt/sellers', keyArgs] as const
}

export function useGetSellerRegisterPvtSellers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt.sellers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSellerRegisterPvtSellers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt.sellers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSellerRegisterPvtSellersKey() {
  return ['seller-register', '/seller-register/pvt/sellers', 'POST'] as const
}

export function usePostSellerRegisterPvtSellers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[0]
      options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSellerRegisterPvtSellersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[0]
        options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[0]
            options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt.sellers.post(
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

export function getGetSellerRegisterPvtSellersSellerIdKey(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: Parameters<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seller-register', '/seller-register/pvt/sellers/{sellerId}', params, keyArgs] as const
}

export function useGetSellerRegisterPvtSellersSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersSellerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSellerRegisterPvtSellersSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersSellerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSellerRegisterPvtSellersSellerIdKey() {
  return ['seller-register', '/seller-register/pvt/sellers/{sellerId}', 'PATCH'] as const
}

export function usePatchSellerRegisterPvtSellersSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSellerRegisterPvtSellersSellerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']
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
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSellerRegisterPvtSellersSellerIdCommissionsKey(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/commissions',
    params,
    keyArgs,
  ] as const
}

export function useGetSellerRegisterPvtSellersSellerIdCommissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersSellerIdCommissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .commissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSellerRegisterPvtSellersSellerIdCommissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersSellerIdCommissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .commissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSellerRegisterPvtSellersSellerIdCommissionsCategoriesKey() {
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/commissions/categories',
    'PUT',
  ] as const
}

export function usePutSellerRegisterPvtSellersSellerIdCommissionsCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['seller-register']['pvt']['sellers']
        >['commissions']['categories']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['seller-register']['pvt']['sellers']
            >['commissions']['categories']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['seller-register']['pvt']['sellers']
          >['commissions']['categories']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['seller-register']['pvt']['sellers']
          >['commissions']['categories']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSellerRegisterPvtSellersSellerIdCommissionsCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['seller-register']['pvt']['sellers']
            >['commissions']['categories']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['seller-register']['pvt']['sellers']
          >['commissions']['categories']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['seller-register']['pvt']['sellers']
          >['commissions']['categories']['put']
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
                (typeof client)['seller-register']['pvt']['sellers']
              >['commissions']['categories']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['seller-register']['pvt']['sellers']
              >['commissions']['categories']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .commissions.categories.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSellerRegisterPvtSellersSellerIdCommissionsCategoryIdKey(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/commissions/{categoryId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSellerRegisterPvtSellersSellerIdCommissionsCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersSellerIdCommissionsCategoryIdKey(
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
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .commissions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSellerRegisterPvtSellersSellerIdCommissionsCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersSellerIdCommissionsCategoryIdKey(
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
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .commissions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSellerRegisterPvtSellersSellerIdCommissionsCategoryIdKey() {
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/commissions/{categoryId}',
    'PUT',
  ] as const
}

export function usePutSellerRegisterPvtSellersSellerIdCommissionsCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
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
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSellerRegisterPvtSellersSellerIdCommissionsCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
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
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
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
                ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .commissions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdKey() {
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/commissions/{categoryId}',
    'DELETE',
  ] as const
}

export function useDeleteSellerRegisterPvtSellersSellerIdCommissionsCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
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
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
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
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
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
                ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          .commissions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSellerRegisterPvtSellersSellerIdSalesChannelMappingKey(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['seller-register']['pvt']['sellers']
    >['sales-channel']['mapping']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/sales-channel/mapping',
    params,
    keyArgs,
  ] as const
}

export function useGetSellerRegisterPvtSellersSellerIdSalesChannelMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['seller-register']['pvt']['sellers']
        >['sales-channel']['mapping']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['seller-register']['pvt']['sellers']
            >['sales-channel']['mapping']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['seller-register']['pvt']['sellers']
      >['sales-channel']['mapping']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersSellerIdSalesChannelMappingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['seller-register']['pvt']['sellers']
            >['sales-channel']['mapping']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          ['sales-channel'].mapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSellerRegisterPvtSellersSellerIdSalesChannelMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['seller-register']['pvt']['sellers']
        >['sales-channel']['mapping']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['seller-register']['pvt']['sellers']
            >['sales-channel']['mapping']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['seller-register']['pvt']['sellers']
      >['sales-channel']['mapping']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSellerRegisterPvtSellersSellerIdSalesChannelMappingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['seller-register']['pvt']['sellers']
            >['sales-channel']['mapping']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          ['sales-channel'].mapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSellerRegisterPvtSellersSellerIdSalesChannelMappingKey() {
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/sales-channel/mapping',
    'PUT',
  ] as const
}

export function usePutSellerRegisterPvtSellersSellerIdSalesChannelMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['seller-register']['pvt']['sellers']
        >['sales-channel']['mapping']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['seller-register']['pvt']['sellers']
            >['sales-channel']['mapping']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['seller-register']['pvt']['sellers']
          >['sales-channel']['mapping']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['seller-register']['pvt']['sellers']
          >['sales-channel']['mapping']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSellerRegisterPvtSellersSellerIdSalesChannelMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['seller-register']['pvt']['sellers']
            >['sales-channel']['mapping']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['seller-register']['pvt']['sellers']
          >['sales-channel']['mapping']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['seller-register']['pvt']['sellers']
          >['sales-channel']['mapping']['put']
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
                (typeof client)['seller-register']['pvt']['sellers']
              >['sales-channel']['mapping']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['seller-register']['pvt']['sellers']
              >['sales-channel']['mapping']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['seller-register'].pvt
          .sellers(params)
          ['sales-channel'].mapping.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
