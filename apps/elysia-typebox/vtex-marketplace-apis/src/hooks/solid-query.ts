import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getPostNotificatorSellerIdChangenotificationSkuIdInventoryMutationKey() {
  return [
    'notificator',
    '/notificator/{sellerId}/changenotification/{skuId}/inventory',
    'POST',
  ] as const
}

export function getPostNotificatorSellerIdChangenotificationSkuIdInventoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['inventory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificator>[0],
  params2: Parameters<ReturnType<typeof client.notificator>['changenotification']>[0],
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['inventory']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['inventory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificatorSellerIdChangenotificationSkuIdInventoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .notificator(params)
        .changenotification(params2)
        .inventory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificatorSellerIdChangenotificationSkuIdInventory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['inventory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notificator>[0],
  params2: () => Parameters<ReturnType<typeof client.notificator>['changenotification']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPostNotificatorSellerIdChangenotificationSkuIdInventoryMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNotificatorSellerIdChangenotificationSkuIdPriceMutationKey() {
  return [
    'notificator',
    '/notificator/{sellerId}/changenotification/{skuId}/price',
    'POST',
  ] as const
}

export function getPostNotificatorSellerIdChangenotificationSkuIdPriceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificator>[0],
  params2: Parameters<ReturnType<typeof client.notificator>['changenotification']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificatorSellerIdChangenotificationSkuIdPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .notificator(params)
        .changenotification(params2)
        .price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificatorSellerIdChangenotificationSkuIdPrice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notificator>[0],
  params2: () => Parameters<ReturnType<typeof client.notificator>['changenotification']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.notificator>['changenotification']
                >['price']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
    const mutationDefaults = getPostNotificatorSellerIdChangenotificationSkuIdPriceMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOfferManagerPvtOffersQueryKey(
  options: Parameters<(typeof client)['offer-manager']['pvt']['offers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offer-manager', '/offer-manager/pvt/offers', keyArgs] as const
}

export function getOfferManagerPvtOffersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['offer-manager']['pvt']['offers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferManagerPvtOffersQueryKey>
  >({
    queryKey: getOfferManagerPvtOffersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['offer-manager'].pvt.offers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOfferManagerPvtOffers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfferManagerPvtOffersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['offer-manager']['pvt']['offers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOfferManagerPvtOffersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOfferManagerPvtProductProductIdQueryKey(
  params: Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  options: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offer-manager', '/offer-manager/pvt/product/{productId}', params, keyArgs] as const
}

export function getOfferManagerPvtProductProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  options: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferManagerPvtProductProductIdQueryKey>
  >({
    queryKey: getOfferManagerPvtProductProductIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['offer-manager'].pvt
        .product(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfferManagerPvtProductProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfferManagerPvtProductProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOfferManagerPvtProductProductIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOfferManagerPvtProductProductIdSkuSkuIdQueryKey(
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

export function getOfferManagerPvtProductProductIdSkuSkuIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferManagerPvtProductProductIdSkuSkuIdQueryKey>
  >({
    queryKey: getOfferManagerPvtProductProductIdSkuSkuIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['offer-manager'].pvt
        .product(params)
        .sku(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfferManagerPvtProductProductIdSkuSkuId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['offer-manager']['pvt']['product']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfferManagerPvtProductProductIdSkuSkuIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOfferManagerPvtProductProductIdSkuSkuIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSellerRegisterPvtSellerLeadsQueryKey(
  options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seller-register', '/seller-register/pvt/seller-leads', keyArgs] as const
}

export function getSellerRegisterPvtSellerLeadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSellerRegisterPvtSellerLeadsQueryKey>
  >({
    queryKey: getSellerRegisterPvtSellerLeadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['seller-register'].pvt['seller-leads'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSellerRegisterPvtSellerLeads<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSellerRegisterPvtSellerLeadsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSellerRegisterPvtSellerLeadsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSellerRegisterPvtSellerLeadsMutationKey() {
  return ['seller-register', '/seller-register/pvt/seller-leads', 'POST'] as const
}

export function getPostSellerRegisterPvtSellerLeadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['post']>[0]
      options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSellerRegisterPvtSellerLeadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt['seller-leads'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostSellerRegisterPvtSellerLeads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['post']>[0]
            options: Parameters<
              (typeof client)['seller-register']['pvt']['seller-leads']['post']
            >[1]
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
    const mutationDefaults = getPostSellerRegisterPvtSellerLeadsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSellerRegisterPvtSellerLeadsSellerLeadIdQueryKey(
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

export function getSellerRegisterPvtSellerLeadsSellerLeadIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSellerRegisterPvtSellerLeadsSellerLeadIdQueryKey>
  >({
    queryKey: getSellerRegisterPvtSellerLeadsSellerLeadIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['seller-register'].pvt['seller-leads'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSellerRegisterPvtSellerLeadsSellerLeadId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSellerRegisterPvtSellerLeadsSellerLeadIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSellerRegisterPvtSellerLeadsSellerLeadIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutSellerRegisterPvtSellerLeadsSellerLeadIdMutationKey() {
  return ['seller-register', '/seller-register/pvt/seller-leads/{sellerLeadId}', 'PUT'] as const
}

export function getPutSellerRegisterPvtSellerLeadsSellerLeadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSellerRegisterPvtSellerLeadsSellerLeadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt['seller-leads'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutSellerRegisterPvtSellerLeadsSellerLeadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']
            >[1]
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
    const mutationDefaults = getPutSellerRegisterPvtSellerLeadsSellerLeadIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSellerRegisterPvtSellerLeadsSellerLeadIdMutationKey() {
  return ['seller-register', '/seller-register/pvt/seller-leads/{sellerLeadId}', 'DELETE'] as const
}

export function getDeleteSellerRegisterPvtSellerLeadsSellerLeadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSellerRegisterPvtSellerLeadsSellerLeadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt['seller-leads'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSellerRegisterPvtSellerLeadsSellerLeadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']
            >[1]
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
    const mutationDefaults = getDeleteSellerRegisterPvtSellerLeadsSellerLeadIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSellerRegisterPvtSellerLeadsSellerLeadIdSellerMutationKey() {
  return [
    'seller-register',
    '/seller-register/pvt/seller-leads/{sellerLeadId}/seller',
    'PUT',
  ] as const
}

export function getPutSellerRegisterPvtSellerLeadsSellerLeadIdSellerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSellerRegisterPvtSellerLeadsSellerLeadIdSellerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt['seller-leads'](
        params,
      ).seller.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSellerRegisterPvtSellerLeadsSellerLeadIdSeller<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['seller-register']['pvt']['seller-leads']
                >['seller']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['seller']['put']
            >[1]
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
    const mutationDefaults = getPutSellerRegisterPvtSellerLeadsSellerLeadIdSellerMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutSellerRegisterPvtSellerLeadsSellerLeadIdStatusMutationKey() {
  return [
    'seller-register',
    '/seller-register/pvt/seller-leads/{sellerLeadId}/status',
    'PUT',
  ] as const
}

export function getPutSellerRegisterPvtSellerLeadsSellerLeadIdStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSellerRegisterPvtSellerLeadsSellerLeadIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt['seller-leads'](
        params,
      ).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSellerRegisterPvtSellerLeadsSellerLeadIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['seller-register']['pvt']['seller-leads']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['status']['put']
            >[1]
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
    const mutationDefaults = getPutSellerRegisterPvtSellerLeadsSellerLeadIdStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSellerRegisterPvtSellersQueryKey(
  options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seller-register', '/seller-register/pvt/sellers', keyArgs] as const
}

export function getSellerRegisterPvtSellersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSellerRegisterPvtSellersQueryKey>
  >({
    queryKey: getSellerRegisterPvtSellersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['seller-register'].pvt.sellers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSellerRegisterPvtSellers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSellerRegisterPvtSellersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSellerRegisterPvtSellersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSellerRegisterPvtSellersMutationKey() {
  return ['seller-register', '/seller-register/pvt/sellers', 'POST'] as const
}

export function getPostSellerRegisterPvtSellersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[0]
      options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSellerRegisterPvtSellersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt.sellers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSellerRegisterPvtSellers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[0]
            options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['post']>[1]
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
    const mutationDefaults = getPostSellerRegisterPvtSellersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSellerRegisterPvtSellersSellerIdQueryKey(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: Parameters<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['seller-register', '/seller-register/pvt/sellers/{sellerId}', params, keyArgs] as const
}

export function getSellerRegisterPvtSellersSellerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: Parameters<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSellerRegisterPvtSellersSellerIdQueryKey>
  >({
    queryKey: getSellerRegisterPvtSellersSellerIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['seller-register'].pvt
        .sellers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSellerRegisterPvtSellersSellerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSellerRegisterPvtSellersSellerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSellerRegisterPvtSellersSellerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchSellerRegisterPvtSellersSellerIdMutationKey() {
  return ['seller-register', '/seller-register/pvt/sellers/{sellerId}', 'PATCH'] as const
}

export function getPatchSellerRegisterPvtSellersSellerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']>[0]
      options: Parameters<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSellerRegisterPvtSellersSellerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt
        .sellers(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSellerRegisterPvtSellersSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']
            >[1]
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
    const mutationDefaults = getPatchSellerRegisterPvtSellersSellerIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSellerRegisterPvtSellersSellerIdCommissionsQueryKey(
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

export function getSellerRegisterPvtSellersSellerIdCommissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSellerRegisterPvtSellersSellerIdCommissionsQueryKey>
  >({
    queryKey: getSellerRegisterPvtSellersSellerIdCommissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['seller-register'].pvt
        .sellers(params)
        .commissions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSellerRegisterPvtSellersSellerIdCommissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['seller-register']['pvt']['sellers']
                >['commissions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSellerRegisterPvtSellersSellerIdCommissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSellerRegisterPvtSellersSellerIdCommissionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutSellerRegisterPvtSellersSellerIdCommissionsCategoriesMutationKey() {
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/commissions/categories',
    'PUT',
  ] as const
}

export function getPutSellerRegisterPvtSellersSellerIdCommissionsCategoriesMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutSellerRegisterPvtSellersSellerIdCommissionsCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt
        .sellers(params)
        .commissions.categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSellerRegisterPvtSellersSellerIdCommissionsCategories<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPutSellerRegisterPvtSellersSellerIdCommissionsCategoriesMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdQueryKey(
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

export function getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdQueryKey>
  >({
    queryKey: getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['seller-register'].pvt
        .sellers(params)
        .commissions(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSellerRegisterPvtSellersSellerIdCommissionsCategoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<typeof getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationKey() {
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/commissions/{categoryId}',
    'PUT',
  ] as const
}

export function getPutSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt
        .sellers(params)
        .commissions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSellerRegisterPvtSellersSellerIdCommissionsCategoryId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPutSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationKey() {
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/commissions/{categoryId}',
    'DELETE',
  ] as const
}

export function getDeleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt
        .sellers(params)
        .commissions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSellerRegisterPvtSellersSellerIdCommissionsCategoryId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getDeleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSellerRegisterPvtSellersSellerIdSalesChannelMappingQueryKey(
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

export function getSellerRegisterPvtSellersSellerIdSalesChannelMappingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['seller-register']['pvt']['sellers']
        >['sales-channel']['mapping']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      (typeof client)['seller-register']['pvt']['sellers']
    >['sales-channel']['mapping']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getSellerRegisterPvtSellersSellerIdSalesChannelMappingQueryKey>
  >({
    queryKey: getSellerRegisterPvtSellersSellerIdSalesChannelMappingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['seller-register'].pvt
        .sellers(params)
        ['sales-channel'].mapping.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSellerRegisterPvtSellersSellerIdSalesChannelMapping<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['seller-register']['pvt']['sellers']
        >['sales-channel']['mapping']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<typeof getSellerRegisterPvtSellersSellerIdSalesChannelMappingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['seller-register']['pvt']['sellers']
      >['sales-channel']['mapping']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSellerRegisterPvtSellersSellerIdSalesChannelMappingQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutSellerRegisterPvtSellersSellerIdSalesChannelMappingMutationKey() {
  return [
    'seller-register',
    '/seller-register/pvt/sellers/{sellerId}/sales-channel/mapping',
    'PUT',
  ] as const
}

export function getPutSellerRegisterPvtSellersSellerIdSalesChannelMappingMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutSellerRegisterPvtSellersSellerIdSalesChannelMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['seller-register'].pvt
        .sellers(params)
        ['sales-channel'].mapping.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSellerRegisterPvtSellersSellerIdSalesChannelMapping<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPutSellerRegisterPvtSellersSellerIdSalesChannelMappingMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
