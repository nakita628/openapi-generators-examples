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

export function usePostNotificatorSellerIdChangenotificationSkuIdInventory<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostNotificatorSellerIdChangenotificationSkuIdInventoryMutationOptions<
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

export function usePostNotificatorSellerIdChangenotificationSkuIdPrice<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.notificator>['changenotification']>['price']['post']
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
  const mutationDefaults = getPostNotificatorSellerIdChangenotificationSkuIdPriceMutationOptions<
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

export function useOfferManagerPvtOffers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferManagerPvtOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['offer-manager']['pvt']['offers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOfferManagerPvtOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOfferManagerPvtOffers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['offer-manager']['pvt']['offers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferManagerPvtOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['offer-manager']['pvt']['offers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOfferManagerPvtOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useOfferManagerPvtProductProductId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferManagerPvtProductProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOfferManagerPvtProductProductIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferManagerPvtProductProductId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferManagerPvtProductProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOfferManagerPvtProductProductIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useOfferManagerPvtProductProductIdSkuSkuId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOfferManagerPvtProductProductIdSkuSkuIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferManagerPvtProductProductIdSkuSkuId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['offer-manager']['pvt']['product']>['sku']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOfferManagerPvtProductProductIdSkuSkuIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useSellerRegisterPvtSellerLeads<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSellerRegisterPvtSellerLeadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSellerRegisterPvtSellerLeadsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSellerRegisterPvtSellerLeads<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSellerRegisterPvtSellerLeadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSellerRegisterPvtSellerLeadsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostSellerRegisterPvtSellerLeads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSellerRegisterPvtSellerLeadsMutationOptions<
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

export function useSellerRegisterPvtSellerLeadsSellerLeadId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSellerRegisterPvtSellerLeadsSellerLeadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSellerRegisterPvtSellerLeadsSellerLeadIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSellerRegisterPvtSellerLeadsSellerLeadId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSellerRegisterPvtSellerLeadsSellerLeadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSellerRegisterPvtSellerLeadsSellerLeadIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutSellerRegisterPvtSellerLeadsSellerLeadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSellerRegisterPvtSellerLeadsSellerLeadIdMutationOptions<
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

export function useDeleteSellerRegisterPvtSellerLeadsSellerLeadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['seller-leads']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSellerRegisterPvtSellerLeadsSellerLeadIdMutationOptions<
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

export function usePutSellerRegisterPvtSellerLeadsSellerLeadIdSeller<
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
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSellerRegisterPvtSellerLeadsSellerLeadIdSellerMutationOptions<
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

export function usePutSellerRegisterPvtSellerLeadsSellerLeadIdStatus<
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
  params: Parameters<(typeof client)['seller-register']['pvt']['seller-leads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSellerRegisterPvtSellerLeadsSellerLeadIdStatusMutationOptions<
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

export function useSellerRegisterPvtSellers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSellerRegisterPvtSellersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSellerRegisterPvtSellersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSellerRegisterPvtSellers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSellerRegisterPvtSellersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['seller-register']['pvt']['sellers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSellerRegisterPvtSellersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostSellerRegisterPvtSellers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['seller-register']['pvt']['sellers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSellerRegisterPvtSellersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useSellerRegisterPvtSellersSellerId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSellerRegisterPvtSellersSellerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSellerRegisterPvtSellersSellerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSellerRegisterPvtSellersSellerId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSellerRegisterPvtSellersSellerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSellerRegisterPvtSellersSellerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePatchSellerRegisterPvtSellersSellerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSellerRegisterPvtSellersSellerIdMutationOptions<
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

export function useSellerRegisterPvtSellersSellerIdCommissions<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSellerRegisterPvtSellersSellerIdCommissionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSellerRegisterPvtSellersSellerIdCommissions<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSellerRegisterPvtSellersSellerIdCommissionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutSellerRegisterPvtSellersSellerIdCommissionsCategoriesMutationOptions<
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

export function useSellerRegisterPvtSellersSellerIdCommissionsCategoryId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSellerRegisterPvtSellersSellerIdCommissionsCategoryId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['seller-register']['pvt']['sellers']>['commissions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdMutationOptions<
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

export function useSellerRegisterPvtSellersSellerIdSalesChannelMapping<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['seller-register']['pvt']['sellers']
      >['sales-channel']['mapping']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSellerRegisterPvtSellersSellerIdSalesChannelMappingQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSellerRegisterPvtSellersSellerIdSalesChannelMapping<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['seller-register']['pvt']['sellers']
      >['sales-channel']['mapping']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSellerRegisterPvtSellersSellerIdSalesChannelMappingQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['seller-register']['pvt']['sellers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSellerRegisterPvtSellersSellerIdSalesChannelMappingMutationOptions<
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
