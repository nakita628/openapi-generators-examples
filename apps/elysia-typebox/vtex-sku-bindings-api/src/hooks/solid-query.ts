import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCatalogKey() {
  return ['catalog'] as const
}

export function getSkuBindingKey() {
  return ['sku-binding'] as const
}

export function getCatalogPvtSkusellersSkuIdQueryKey(
  params: Parameters<typeof client.catalog.pvt.skusellers>[0],
) {
  return ['catalog', '/catalog/pvt/skusellers/{skuId}', params] as const
}

export function getCatalogPvtSkusellersSkuIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.pvt.skusellers>[0],
  options: Parameters<ReturnType<typeof client.catalog.pvt.skusellers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogPvtSkusellersSkuIdQueryKey>
  >({
    queryKey: getCatalogPvtSkusellersSkuIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog.pvt
        .skusellers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCatalogPvtSkusellersSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.catalog.pvt.skusellers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCatalogPvtSkusellersSkuIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.catalog.pvt.skusellers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCatalogPvtSkusellersSkuIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdMutationKey() {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/activate/{sellerId}/{skuSellerId}',
    'POST',
  ] as const
}

export function getPostSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller
        .activate(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSkuBindingPvtSkusellerActivateSellerIdSkuSellerId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdMutationOptions<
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

export function getSkuBindingPvtSkusellerAdminQueryKey(
  options: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sku-binding', '/sku-binding/pvt/skuseller/admin', keyArgs] as const
}

export function getSkuBindingPvtSkusellerAdminQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSkuBindingPvtSkusellerAdminQueryKey>
  >({
    queryKey: getSkuBindingPvtSkusellerAdminQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller.admin.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSkuBindingPvtSkusellerAdmin<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSkuBindingPvtSkusellerAdminQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSkuBindingPvtSkusellerAdminQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationKey() {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/changenotification/{sellerId}/{sellerSkuId}',
    'POST',
  ] as const
}

export function getPostSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller
        .changenotification(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
  >[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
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
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
              >['post']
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
      getPostSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationOptions<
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

export function getPostSkuBindingPvtSkusellerChangenotificationSkuIdMutationKey() {
  return ['sku-binding', '/sku-binding/pvt/skuseller/changenotification/{skuId}', 'POST'] as const
}

export function getPostSkuBindingPvtSkusellerChangenotificationSkuIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>[0]) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkuBindingPvtSkusellerChangenotificationSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller
        .changenotification(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSkuBindingPvtSkusellerChangenotificationSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client)['sku-binding']['pvt']['skuseller']['changenotification']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostSkuBindingPvtSkusellerChangenotificationSkuIdMutationOptions<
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

export function getPostSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdMutationKey() {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/inactivate/{sellerId}/{skuSellerId}',
    'POST',
  ] as const
}

export function getPostSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller
        .inactivate(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSkuBindingPvtSkusellerInactivateSellerIdSkuSellerId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdMutationOptions<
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

export function getPostSkuBindingPvtSkusellerInsertionMutationKey() {
  return ['sku-binding', '/sku-binding/pvt/skuseller/insertion', 'POST'] as const
}

export function getPostSkuBindingPvtSkusellerInsertionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>[0]
      options: Parameters<
        (typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkuBindingPvtSkusellerInsertionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller.insertion.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostSkuBindingPvtSkusellerInsertion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']
            >[0]
            options: Parameters<
              (typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']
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
    const mutationDefaults = getPostSkuBindingPvtSkusellerInsertionMutationOptions<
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

export function getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryKey(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>[0],
) {
  return ['sku-binding', '/sku-binding/pvt/skuseller/list/bysellerId/{sellerId}', params] as const
}

export function getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryKey>
  >({
    queryKey: getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller.list
        .bysellerId(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSkuBindingPvtSkusellerListBysellerIdSellerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<typeof getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryKey(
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

export function getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryKey>
  >({
    queryKey: getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller.paged
        .sellerid(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSkuBindingPvtSkusellerPagedSelleridSellerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<typeof getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdMutationKey() {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/remove/{sellerId}/{sellerSkuId}',
    'POST',
  ] as const
}

export function getPostSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>[0],
  params2: Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>>[0],
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller
        .remove(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSkuBindingPvtSkusellerRemoveSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPostSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdMutationOptions<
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

export function getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryKey(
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

export function getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0],
  params2: Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryKey>
  >({
    queryKey: getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sku-binding'].pvt
        .skuseller(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSkuBindingPvtSkusellerSellerIdSellerSkuId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutSkuBindingPvtSkusellerSellerIdSellerSkuIdMutationKey() {
  return ['sku-binding', '/sku-binding/pvt/skuseller/{sellerId}/{sellerSkuId}', 'PUT'] as const
}

export function getPutSkuBindingPvtSkusellerSellerIdSellerSkuIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0],
  params2: Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSkuBindingPvtSkusellerSellerIdSellerSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sku-binding'].pvt
        .skuseller(params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSkuBindingPvtSkusellerSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']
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
    const mutationDefaults = getPutSkuBindingPvtSkusellerSellerIdSellerSkuIdMutationOptions<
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
