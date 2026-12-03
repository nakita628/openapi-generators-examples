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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
        .merchants(toValue(params))
        .generatePaymentsAppBoardingToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdGeneratePaymentsAppBoardingToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostMerchantsMerchantIdGeneratePaymentsAppBoardingTokenMutationOptions<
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

export function getMerchantsMerchantIdPaymentsAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['paymentsApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/paymentsApps', toValue(params), keyArgs] as const
}

export function getMerchantsMerchantIdPaymentsAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['paymentsApps']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdPaymentsAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .paymentsApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMerchantsMerchantIdPaymentsApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdPaymentsAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['paymentsApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdPaymentsAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .paymentsApps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['paymentsApps']>[0]>,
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
        .merchants(toValue(params))
        .paymentsApps(toValue(params2))
        .revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdPaymentsAppsInstallationIdRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['paymentsApps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostMerchantsMerchantIdPaymentsAppsInstallationIdRevokeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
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
        .merchants(toValue(params))
        .stores(toValue(params2))
        .generatePaymentsAppBoardingToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingToken<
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenMutationOptions<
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

export function getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{storeId}/paymentsApps',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .stores(toValue(params2))
        .paymentsApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMerchantsMerchantIdStoresStoreIdPaymentsApps<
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdStoresStoreIdPaymentsAppsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .stores(toValue(params2))
          .paymentsApps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
