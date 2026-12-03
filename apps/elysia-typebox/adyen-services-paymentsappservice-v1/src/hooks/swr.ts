import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMerchantsKey() {
  return ['merchants'] as const
}

export function getPostMerchantsMerchantIdGeneratePaymentsAppBoardingTokenKey() {
  return ['merchants', '/merchants/{merchantId}/generatePaymentsAppBoardingToken', 'POST'] as const
}

export function usePostMerchantsMerchantIdGeneratePaymentsAppBoardingToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdGeneratePaymentsAppBoardingTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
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
              ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['generatePaymentsAppBoardingToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .generatePaymentsAppBoardingToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdPaymentsAppsKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['paymentsApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/paymentsApps', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdPaymentsApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['paymentsApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPaymentsAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).paymentsApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdPaymentsApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['paymentsApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPaymentsAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).paymentsApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdPaymentsAppsInstallationIdRevokeKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentsApps/{installationId}/revoke',
    'POST',
  ] as const
}

export function usePostMerchantsMerchantIdPaymentsAppsInstallationIdRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentsApps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdPaymentsAppsInstallationIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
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
              ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['paymentsApps']>['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .paymentsApps(params2)
          .revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{storeId}/generatePaymentsAppBoardingToken',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.merchants>['stores']
              >['generatePaymentsAppBoardingToken']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.merchants>['stores']
              >['generatePaymentsAppBoardingToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .generatePaymentsAppBoardingToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdStoresStoreIdPaymentsAppsKey(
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

export function useGetMerchantsMerchantIdStoresStoreIdPaymentsApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresStoreIdPaymentsAppsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .paymentsApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdStoresStoreIdPaymentsApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresStoreIdPaymentsAppsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['paymentsApps']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .paymentsApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
