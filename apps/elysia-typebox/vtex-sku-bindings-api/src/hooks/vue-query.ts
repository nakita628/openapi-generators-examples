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

export function getCatalogKey() {
  return ['catalog'] as const
}

export function getSkuBindingKey() {
  return ['sku-binding'] as const
}

export function getCatalogPvtSkusellersSkuIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.catalog.pvt.skusellers>[0]>,
) {
  return ['catalog', '/catalog/pvt/skusellers/{skuId}', toValue(params)] as const
}

export function getCatalogPvtSkusellersSkuIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalog.pvt.skusellers>[0]>,
  options: Parameters<ReturnType<typeof client.catalog.pvt.skusellers>['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogPvtSkusellersSkuIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalog.pvt
        .skusellers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCatalogPvtSkusellersSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.catalog.pvt.skusellers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalog.pvt.skusellers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogPvtSkusellersSkuIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.catalog.pvt.skusellers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCatalogPvtSkusellersSkuIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalog.pvt
          .skusellers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>>[0]
  >,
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
        .activate(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['activate']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdMutationOptions<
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

export function getSkuBindingPvtSkusellerAdminQueryKey(
  options: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sku-binding', '/sku-binding/pvt/skuseller/admin', keyArgs] as const
}

export function getSkuBindingPvtSkusellerAdminQueryOptions(
  options: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>[0],
) {
  return {
    queryKey: getSkuBindingPvtSkusellerAdminQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller.admin.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSkuBindingPvtSkusellerAdmin<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSkuBindingPvtSkusellerAdminQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['admin']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSkuBindingPvtSkusellerAdminQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.admin.get({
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
    >[0]
  >,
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
        .changenotification(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>[0]
  >,
) {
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
        .changenotification(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['changenotification']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSkuBindingPvtSkusellerChangenotificationSkuIdMutationOptions<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>>[0]
  >,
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
        .inactivate(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['inactivate']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdMutationOptions<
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

export function usePostSkuBindingPvtSkusellerInsertion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['insertion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSkuBindingPvtSkusellerInsertionMutationOptions<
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

export function getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>[0]
  >,
) {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/list/bysellerId/{sellerId}',
    toValue(params),
  ] as const
}

export function getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller.list
        .bysellerId(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSkuBindingPvtSkusellerListBysellerIdSellerId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['list']['bysellerId']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSkuBindingPvtSkusellerListBysellerIdSellerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.list
          .bysellerId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/paged/sellerid/{sellerId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sku-binding'].pvt.skuseller.paged
        .sellerid(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSkuBindingPvtSkusellerPagedSelleridSellerId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['paged']['sellerid']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSkuBindingPvtSkusellerPagedSelleridSellerIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sku-binding'].pvt.skuseller.paged
          .sellerid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>>[0]
  >,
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
        .remove(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']['remove']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdMutationOptions<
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

export function getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0]
  >,
) {
  return [
    'sku-binding',
    '/sku-binding/pvt/skuseller/{sellerId}/{sellerSkuId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sku-binding'].pvt
        .skuseller(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSkuBindingPvtSkusellerSellerIdSellerSkuId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSkuBindingPvtSkusellerSellerIdSellerSkuIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sku-binding'].pvt
          .skuseller(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0]
  >,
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
        .skuseller(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSkuBindingPvtSkusellerSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sku-binding']['pvt']['skuseller']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['sku-binding']['pvt']['skuseller']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSkuBindingPvtSkusellerSellerIdSellerSkuIdMutationOptions<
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
