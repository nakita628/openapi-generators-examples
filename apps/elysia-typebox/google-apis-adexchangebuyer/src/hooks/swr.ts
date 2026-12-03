import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getBillinginfoKey() {
  return ['billinginfo'] as const
}

export function getCreativesKey() {
  return ['creatives'] as const
}

export function getPerformancereportKey() {
  return ['performancereport'] as const
}

export function getPretargetingconfigsKey() {
  return ['pretargetingconfigs'] as const
}

export function getPrivateauctionKey() {
  return ['privateauction'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getProposalsKey() {
  return ['proposals'] as const
}

export function getPublisherKey() {
  return ['publisher'] as const
}

export function getGetAccountsKey() {
  return ['accounts', '/accounts'] as const
}

export function useGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountsIdKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{id}', params] as const
}

export function useGetAccountsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountsIdKey() {
  return ['accounts', '/accounts/{id}', 'PUT'] as const
}

export function usePutAccountsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAccountsIdKey() {
  return ['accounts', '/accounts/{id}', 'PATCH'] as const
}

export function usePatchAccountsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBillinginfoKey() {
  return ['billinginfo', '/billinginfo'] as const
}

export function useGetBillinginfo<
  TError = Exclude<Awaited<ReturnType<typeof client.billinginfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billinginfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billinginfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBillinginfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.billinginfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billinginfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillinginfo<
  TError = Exclude<Awaited<ReturnType<typeof client.billinginfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billinginfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billinginfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBillinginfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.billinginfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billinginfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBillinginfoAccountIdKey(params: Parameters<typeof client.billinginfo>[0]) {
  return ['billinginfo', '/billinginfo/{accountId}', params] as const
}

export function useGetBillinginfoAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billinginfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billinginfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillinginfoAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billinginfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillinginfoAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billinginfo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billinginfo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillinginfoAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billinginfo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billinginfo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBillinginfoAccountIdBillingIdKey(
  params: Parameters<typeof client.billinginfo>[0],
  params2: Parameters<ReturnType<typeof client.billinginfo>>[0],
) {
  return ['billinginfo', '/billinginfo/{accountId}/{billingId}', params, params2] as const
}

export function useGetBillinginfoAccountIdBillingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billinginfo>[0],
  params2: Parameters<ReturnType<typeof client.billinginfo>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillinginfoAccountIdBillingIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billinginfo(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillinginfoAccountIdBillingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billinginfo>[0],
  params2: Parameters<ReturnType<typeof client.billinginfo>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillinginfoAccountIdBillingIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billinginfo(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBillinginfoAccountIdBillingIdKey() {
  return ['billinginfo', '/billinginfo/{accountId}/{billingId}', 'PUT'] as const
}

export function usePutBillinginfoAccountIdBillingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billinginfo>[0],
  params2: Parameters<ReturnType<typeof client.billinginfo>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBillinginfoAccountIdBillingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.billinginfo(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBillinginfoAccountIdBillingIdKey() {
  return ['billinginfo', '/billinginfo/{accountId}/{billingId}', 'PATCH'] as const
}

export function usePatchBillinginfoAccountIdBillingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billinginfo>[0],
  params2: Parameters<ReturnType<typeof client.billinginfo>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBillinginfoAccountIdBillingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.billinginfo>>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .billinginfo(params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreativesKey(options?: Parameters<typeof client.creatives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['creatives', '/creatives', keyArgs] as const
}

export function useGetCreatives<
  TError = Exclude<Awaited<ReturnType<typeof client.creatives.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.creatives.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.creatives.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreativesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.creatives.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreatives<
  TError = Exclude<Awaited<ReturnType<typeof client.creatives.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.creatives.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.creatives.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreativesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.creatives.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreativesKey() {
  return ['creatives', '/creatives', 'POST'] as const
}

export function usePostCreatives<
  TError = Exclude<Awaited<ReturnType<typeof client.creatives.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.creatives.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.creatives.post>[0]
      options?: Parameters<typeof client.creatives.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreativesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.creatives.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.creatives.post>[0]
        options?: Parameters<typeof client.creatives.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.creatives.post>[0]
            options?: Parameters<typeof client.creatives.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.creatives.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreativesAccountIdBuyerCreativeIdKey(
  params: Parameters<typeof client.creatives>[0],
  params2: Parameters<ReturnType<typeof client.creatives>>[0],
) {
  return ['creatives', '/creatives/{accountId}/{buyerCreativeId}', params, params2] as const
}

export function useGetCreativesAccountIdBuyerCreativeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.creatives>[0],
  params2: Parameters<ReturnType<typeof client.creatives>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.creatives>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreativesAccountIdBuyerCreativeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.creatives(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreativesAccountIdBuyerCreativeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.creatives>[0],
  params2: Parameters<ReturnType<typeof client.creatives>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.creatives>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreativesAccountIdBuyerCreativeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.creatives(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreativesAccountIdBuyerCreativeIdAddDealDealIdKey() {
  return ['creatives', '/creatives/{accountId}/{buyerCreativeId}/addDeal/{dealId}', 'POST'] as const
}

export function usePostCreativesAccountIdBuyerCreativeIdAddDealDealId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.creatives>[0],
  params2: Parameters<ReturnType<typeof client.creatives>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreativesAccountIdBuyerCreativeIdAddDealDealIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['addDeal']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .creatives(params)(params2)
          .addDeal(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreativesAccountIdBuyerCreativeIdListDealsKey(
  params: Parameters<typeof client.creatives>[0],
  params2: Parameters<ReturnType<typeof client.creatives>>[0],
) {
  return [
    'creatives',
    '/creatives/{accountId}/{buyerCreativeId}/listDeals',
    params,
    params2,
  ] as const
}

export function useGetCreativesAccountIdBuyerCreativeIdListDeals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.creatives>[0],
  params2: Parameters<ReturnType<typeof client.creatives>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreativesAccountIdBuyerCreativeIdListDealsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.creatives(params)(params2).listDeals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreativesAccountIdBuyerCreativeIdListDeals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.creatives>[0],
  params2: Parameters<ReturnType<typeof client.creatives>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreativesAccountIdBuyerCreativeIdListDealsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['listDeals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.creatives(params)(params2).listDeals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreativesAccountIdBuyerCreativeIdRemoveDealDealIdKey() {
  return [
    'creatives',
    '/creatives/{accountId}/{buyerCreativeId}/removeDeal/{dealId}',
    'POST',
  ] as const
}

export function usePostCreativesAccountIdBuyerCreativeIdRemoveDealDealId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.creatives>[0],
  params2: Parameters<ReturnType<typeof client.creatives>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreativesAccountIdBuyerCreativeIdRemoveDealDealIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.creatives>>['removeDeal']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .creatives(params)(params2)
          .removeDeal(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPerformancereportKey(
  options: Parameters<typeof client.performancereport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['performancereport', '/performancereport', keyArgs] as const
}

export function useGetPerformancereport<
  TError = Exclude<Awaited<ReturnType<typeof client.performancereport.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.performancereport.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.performancereport.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPerformancereportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.performancereport.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.performancereport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPerformancereport<
  TError = Exclude<Awaited<ReturnType<typeof client.performancereport.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.performancereport.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.performancereport.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPerformancereportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.performancereport.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.performancereport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPretargetingconfigsAccountIdKey(
  params: Parameters<typeof client.pretargetingconfigs>[0],
) {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}', params] as const
}

export function useGetPretargetingconfigsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pretargetingconfigs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pretargetingconfigs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPretargetingconfigsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pretargetingconfigs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPretargetingconfigsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pretargetingconfigs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pretargetingconfigs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPretargetingconfigsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pretargetingconfigs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPretargetingconfigsAccountIdKey() {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}', 'POST'] as const
}

export function usePostPretargetingconfigsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pretargetingconfigs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[0]
        options?: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPretargetingconfigsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pretargetingconfigs>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[0]
        options?: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[0]
            options?: Parameters<ReturnType<typeof client.pretargetingconfigs>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pretargetingconfigs(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPretargetingconfigsAccountIdConfigIdKey(
  params: Parameters<typeof client.pretargetingconfigs>[0],
  params2: Parameters<ReturnType<typeof client.pretargetingconfigs>>[0],
) {
  return [
    'pretargetingconfigs',
    '/pretargetingconfigs/{accountId}/{configId}',
    params,
    params2,
  ] as const
}

export function useGetPretargetingconfigsAccountIdConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pretargetingconfigs>[0],
  params2: Parameters<ReturnType<typeof client.pretargetingconfigs>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPretargetingconfigsAccountIdConfigIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pretargetingconfigs(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPretargetingconfigsAccountIdConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pretargetingconfigs>[0],
  params2: Parameters<ReturnType<typeof client.pretargetingconfigs>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPretargetingconfigsAccountIdConfigIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pretargetingconfigs(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPretargetingconfigsAccountIdConfigIdKey() {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}/{configId}', 'PUT'] as const
}

export function usePutPretargetingconfigsAccountIdConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pretargetingconfigs>[0],
  params2: Parameters<ReturnType<typeof client.pretargetingconfigs>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPretargetingconfigsAccountIdConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.pretargetingconfigs>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .pretargetingconfigs(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePretargetingconfigsAccountIdConfigIdKey() {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}/{configId}', 'DELETE'] as const
}

export function useDeletePretargetingconfigsAccountIdConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.pretargetingconfigs>[0],
  params2: Parameters<ReturnType<typeof client.pretargetingconfigs>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePretargetingconfigsAccountIdConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.pretargetingconfigs>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .pretargetingconfigs(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPretargetingconfigsAccountIdConfigIdKey() {
  return ['pretargetingconfigs', '/pretargetingconfigs/{accountId}/{configId}', 'PATCH'] as const
}

export function usePatchPretargetingconfigsAccountIdConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.pretargetingconfigs>[0],
  params2: Parameters<ReturnType<typeof client.pretargetingconfigs>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPretargetingconfigsAccountIdConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.pretargetingconfigs>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .pretargetingconfigs(params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPrivateauctionPrivateAuctionIdUpdateproposalKey() {
  return ['privateauction', '/privateauction/{privateAuctionId}/updateproposal', 'POST'] as const
}

export function usePostPrivateauctionPrivateAuctionIdUpdateproposal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.privateauction>['updateproposal']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.privateauction>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.privateauction>['updateproposal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.privateauction>['updateproposal']['post']>[0]
        options?: Parameters<ReturnType<typeof client.privateauction>['updateproposal']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrivateauctionPrivateAuctionIdUpdateproposalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.privateauction>['updateproposal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.privateauction>['updateproposal']['post']>[0]
        options?: Parameters<ReturnType<typeof client.privateauction>['updateproposal']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.privateauction>['updateproposal']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.privateauction>['updateproposal']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .privateauction(params)
          .updateproposal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductsSearchKey(
  options?: Parameters<typeof client.products.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products/search', keyArgs] as const
}

export function useGetProductsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.products.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.products.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.products.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.products.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductsProductIdKey(params: Parameters<typeof client.products>[0]) {
  return ['products', '/products/{productId}', params] as const
}

export function useGetProductsProductId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsProductId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProposalsInsertKey() {
  return ['proposals', '/proposals/insert', 'POST'] as const
}

export function usePostProposalsInsert<
  TError = Exclude<Awaited<ReturnType<typeof client.proposals.insert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.proposals.insert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.proposals.insert.post>[0]
      options?: Parameters<typeof client.proposals.insert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProposalsInsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.proposals.insert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.proposals.insert.post>[0]
        options?: Parameters<typeof client.proposals.insert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.proposals.insert.post>[0]
            options?: Parameters<typeof client.proposals.insert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.proposals.insert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProposalsSearchKey(
  options?: Parameters<typeof client.proposals.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proposals', '/proposals/search', keyArgs] as const
}

export function useGetProposalsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.proposals.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.proposals.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.proposals.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProposalsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.proposals.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proposals.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProposalsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.proposals.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.proposals.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.proposals.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProposalsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.proposals.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proposals.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProposalsProposalIdKey(params: Parameters<typeof client.proposals>[0]) {
  return ['proposals', '/proposals/{proposalId}', params] as const
}

export function useGetProposalsProposalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.proposals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProposalsProposalIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proposals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProposalsProposalId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.proposals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProposalsProposalIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proposals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProposalsProposalIdDealsKey(
  params: Parameters<typeof client.proposals>[0],
  options?: Parameters<ReturnType<typeof client.proposals>['deals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proposals', '/proposals/{proposalId}/deals', params, keyArgs] as const
}

export function useGetProposalsProposalIdDeals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.proposals>['deals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProposalsProposalIdDealsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proposals(params).deals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProposalsProposalIdDeals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.proposals>['deals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProposalsProposalIdDealsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proposals(params).deals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProposalsProposalIdDealsDeleteKey() {
  return ['proposals', '/proposals/{proposalId}/deals/delete', 'POST'] as const
}

export function usePostProposalsProposalIdDealsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProposalsProposalIdDealsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['deals']['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .proposals(params)
          .deals.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProposalsProposalIdDealsInsertKey() {
  return ['proposals', '/proposals/{proposalId}/deals/insert', 'POST'] as const
}

export function usePostProposalsProposalIdDealsInsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['insert']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProposalsProposalIdDealsInsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['deals']['insert']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .proposals(params)
          .deals.insert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProposalsProposalIdDealsUpdateKey() {
  return ['proposals', '/proposals/{proposalId}/deals/update', 'POST'] as const
}

export function usePostProposalsProposalIdDealsUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['update']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProposalsProposalIdDealsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['deals']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['deals']['update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .proposals(params)
          .deals.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProposalsProposalIdNotesKey(
  params: Parameters<typeof client.proposals>[0],
  options?: Parameters<ReturnType<typeof client.proposals>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proposals', '/proposals/{proposalId}/notes', params, keyArgs] as const
}

export function useGetProposalsProposalIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.proposals>['notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProposalsProposalIdNotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proposals(params).notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProposalsProposalIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.proposals>['notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProposalsProposalIdNotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proposals(params).notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProposalsProposalIdNotesInsertKey() {
  return ['proposals', '/proposals/{proposalId}/notes/insert', 'POST'] as const
}

export function usePostProposalsProposalIdNotesInsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['insert']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProposalsProposalIdNotesInsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['notes']['insert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['notes']['insert']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .proposals(params)
          .notes.insert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProposalsProposalIdSetupcompleteKey() {
  return ['proposals', '/proposals/{proposalId}/setupcomplete', 'POST'] as const
}

export function usePostProposalsProposalIdSetupcomplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.proposals>['setupcomplete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['setupcomplete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProposalsProposalIdSetupcompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proposals>['setupcomplete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.proposals>['setupcomplete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .proposals(params)
          .setupcomplete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutProposalsProposalIdRevisionNumberUpdateActionKey() {
  return ['proposals', '/proposals/{proposalId}/{revisionNumber}/{updateAction}', 'PUT'] as const
}

export function usePutProposalsProposalIdRevisionNumberUpdateAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  params2: Parameters<ReturnType<typeof client.proposals>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.proposals>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProposalsProposalIdRevisionNumberUpdateActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .proposals(params)(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProposalsProposalIdRevisionNumberUpdateActionKey() {
  return ['proposals', '/proposals/{proposalId}/{revisionNumber}/{updateAction}', 'PATCH'] as const
}

export function usePatchProposalsProposalIdRevisionNumberUpdateAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.proposals>[0],
  params2: Parameters<ReturnType<typeof client.proposals>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.proposals>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProposalsProposalIdRevisionNumberUpdateActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']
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
              ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.proposals>>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .proposals(params)(params2)(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublisherAccountIdProfilesKey(
  params: Parameters<typeof client.publisher>[0],
) {
  return ['publisher', '/publisher/{accountId}/profiles', params] as const
}

export function useGetPublisherAccountIdProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publisher>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.publisher>['profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublisherAccountIdProfilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.publisher(params).profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublisherAccountIdProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publisher>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.publisher>['profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublisherAccountIdProfilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publisher>['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.publisher(params).profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
