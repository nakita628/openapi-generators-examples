import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getMerchantsKey() {
  return ['merchants'] as const
}

export function getPostMerchantsMerchantIdGeneratePaymentsAppBoardingTokenMutationKey() {
  return ['merchants', '/merchants/{merchantId}/generatePaymentsAppBoardingToken', 'POST'] as const
}

export function getPostMerchantsMerchantIdGeneratePaymentsAppBoardingTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdGeneratePaymentsAppBoardingTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .generatePaymentsAppBoardingToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMerchantsMerchantIdGeneratePaymentsAppBoardingToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.merchants>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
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
      getPostMerchantsMerchantIdGeneratePaymentsAppBoardingTokenMutationOptions<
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

export function getMerchantsMerchantIdPaymentsAppsQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['paymentsApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/paymentsApps', params, keyArgs] as const
}

export function getMerchantsMerchantIdPaymentsAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['paymentsApps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdPaymentsAppsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdPaymentsAppsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .paymentsApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMerchantsMerchantIdPaymentsApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.merchants>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantsMerchantIdPaymentsAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['paymentsApps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantsMerchantIdPaymentsAppsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostMerchantsMerchantIdPaymentsAppsInstallationIdRevokeMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentsApps/{installationId}/revoke',
    'POST',
  ] as const
}

export function getPostMerchantsMerchantIdPaymentsAppsInstallationIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentsApps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdPaymentsAppsInstallationIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .paymentsApps(params2)
        .revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMerchantsMerchantIdPaymentsAppsInstallationIdRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.merchants>[0],
  params2: () => Parameters<ReturnType<typeof client.merchants>['paymentsApps']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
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
      getPostMerchantsMerchantIdPaymentsAppsInstallationIdRevokeMutationOptions<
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

export function getPostMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{storeId}/generatePaymentsAppBoardingToken',
    'POST',
  ] as const
}

export function getPostMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['stores']
        >['generatePaymentsAppBoardingToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.merchants>['stores']
          >['generatePaymentsAppBoardingToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.merchants>['stores']
        >['generatePaymentsAppBoardingToken']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.merchants>['stores']
        >['generatePaymentsAppBoardingToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .stores(params2)
        .generatePaymentsAppBoardingToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['stores']
        >['generatePaymentsAppBoardingToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.merchants>[0],
  params2: () => Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.merchants>['stores']
                >['generatePaymentsAppBoardingToken']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.merchants>['stores']
              >['generatePaymentsAppBoardingToken']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.merchants>['stores']
              >['generatePaymentsAppBoardingToken']['post']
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
      getPostMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenMutationOptions<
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

export function getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{storeId}/paymentsApps',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .stores(params2)
        .paymentsApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMerchantsMerchantIdStoresStoreIdPaymentsApps<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.merchants>[0],
  params2: () => Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
