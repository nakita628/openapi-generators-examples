import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDataKey() {
  return ['data'] as const
}

export function getManagementKey() {
  return ['management'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getProvisioningKey() {
  return ['provisioning'] as const
}

export function getUserDeletionKey() {
  return ['userDeletion'] as const
}

export function getGetDataGaKey(options: Parameters<typeof client.data.ga.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/ga', keyArgs] as const
}

export function useGetDataGa<
  TError = Exclude<Awaited<ReturnType<typeof client.data.ga.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.data.ga.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataGaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.ga.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataGa<
  TError = Exclude<Awaited<ReturnType<typeof client.data.ga.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.data.ga.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataGaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.data.ga.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.ga.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataMcfKey(options: Parameters<typeof client.data.mcf.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/mcf', keyArgs] as const
}

export function useGetDataMcf<
  TError = Exclude<Awaited<ReturnType<typeof client.data.mcf.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.data.mcf.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataMcfKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.mcf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataMcf<
  TError = Exclude<Awaited<ReturnType<typeof client.data.mcf.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.data.mcf.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataMcfKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.data.mcf.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.mcf.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataRealtimeKey(options: Parameters<typeof client.data.realtime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/realtime', keyArgs] as const
}

export function useGetDataRealtime<
  TError = Exclude<Awaited<ReturnType<typeof client.data.realtime.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.data.realtime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataRealtimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.realtime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataRealtime<
  TError = Exclude<Awaited<ReturnType<typeof client.data.realtime.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.data.realtime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataRealtimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.data.realtime.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.realtime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetManagementAccountSummariesKey(
  options?: Parameters<typeof client.management.accountSummaries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accountSummaries', keyArgs] as const
}

export function useGetManagementAccountSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.management.accountSummaries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.management.accountSummaries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountSummariesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management.accountSummaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.management.accountSummaries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.management.accountSummaries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountSummariesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.management.accountSummaries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management.accountSummaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetManagementAccountsKey(
  options?: Parameters<typeof client.management.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accounts', keyArgs] as const
}

export function useGetManagementAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.management.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.management.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.management.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.management.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.management.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.management.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.management.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.management.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdEntityUserLinksKey(
  params: Parameters<typeof client.management.accounts>[0],
  options?: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/entityUserLinks',
    params,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdEntityUserLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .entityUserLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdEntityUserLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .entityUserLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdEntityUserLinksKey() {
  return ['management', '/management/accounts/{accountId}/entityUserLinks', 'POST'] as const
}

export function usePostManagementAccountsAccountIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.management.accounts>['entityUserLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.management.accounts>['entityUserLinks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManagementAccountsAccountIdEntityUserLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.management.accounts>['entityUserLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.management.accounts>['entityUserLinks']['post']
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
              ReturnType<typeof client.management.accounts>['entityUserLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.management.accounts>['entityUserLinks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .entityUserLinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdEntityUserLinksLinkIdKey() {
  return ['management', '/management/accounts/{accountId}/entityUserLinks/{linkId}', 'PUT'] as const
}

export function usePutManagementAccountsAccountIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutManagementAccountsAccountIdEntityUserLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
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
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .entityUserLinks(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdEntityUserLinksLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/entityUserLinks/{linkId}',
    'DELETE',
  ] as const
}

export function useDeleteManagementAccountsAccountIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['entityUserLinks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteManagementAccountsAccountIdEntityUserLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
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
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['entityUserLinks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .entityUserLinks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdFiltersKey(
  params: Parameters<typeof client.management.accounts>[0],
  options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accounts/{accountId}/filters', params, keyArgs] as const
}

export function useGetManagementAccountsAccountIdFilters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdFiltersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management.accounts(params).filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdFilters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdFiltersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management.accounts(params).filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdFiltersKey() {
  return ['management', '/management/accounts/{accountId}/filters', 'POST'] as const
}

export function usePostManagementAccountsAccountIdFilters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.management.accounts>['filters']['post']>[0]
        options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManagementAccountsAccountIdFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['filters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.management.accounts>['filters']['post']>[0]
        options?: Parameters<ReturnType<typeof client.management.accounts>['filters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.management.accounts>['filters']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.management.accounts>['filters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .filters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdFiltersFilterIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/filters/{filterId}',
    params,
    params2,
  ] as const
}

export function useGetManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdFiltersFilterIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .filters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdFiltersFilterIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .filters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdFiltersFilterIdKey() {
  return ['management', '/management/accounts/{accountId}/filters/{filterId}', 'PUT'] as const
}

export function usePutManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutManagementAccountsAccountIdFiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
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
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .filters(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdFiltersFilterIdKey() {
  return ['management', '/management/accounts/{accountId}/filters/{filterId}', 'DELETE'] as const
}

export function useDeleteManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteManagementAccountsAccountIdFiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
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
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .filters(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdFiltersFilterIdKey() {
  return ['management', '/management/accounts/{accountId}/filters/{filterId}', 'PATCH'] as const
}

export function usePatchManagementAccountsAccountIdFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchManagementAccountsAccountIdFiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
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
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['filters']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .filters(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesKey(
  params: Parameters<typeof client.management.accounts>[0],
  options?: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/accounts/{accountId}/webproperties', params, keyArgs] as const
}

export function useGetManagementAccountsAccountIdWebproperties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebproperties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesKey() {
  return ['management', '/management/accounts/{accountId}/webproperties', 'POST'] as const
}

export function usePostManagementAccountsAccountIdWebproperties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.management.accounts>['webproperties']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManagementAccountsAccountIdWebpropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.management.accounts>['webproperties']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.management.accounts>['webproperties']['post']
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
              ReturnType<typeof client.management.accounts>['webproperties']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.management.accounts>['webproperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}',
    params,
    params2,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}',
    'PATCH',
  ] as const
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customDataSources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDataSources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDataSources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/deleteUploadData',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['deleteUploadData']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDataSources']
            >['deleteUploadData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['deleteUploadData']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['deleteUploadData']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDataSources']
            >['deleteUploadData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['deleteUploadData']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['deleteUploadData']['post']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['deleteUploadData']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['deleteUploadData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDataSources(params3)
          .deleteUploadData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDataSources']
            >['uploads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']
      >['uploads']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDataSources']
            >['uploads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDataSources(params3)
          .uploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDataSources']
            >['uploads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDataSources']
      >['uploads']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDataSources']
            >['uploads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDataSources(params3)
          .uploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDataSources']
            >['uploads']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDataSources']
            >['uploads']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']['post']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['uploads']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['uploads']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDataSources(params3)
          .uploads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads/{uploadId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['uploads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['uploads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDataSources(params3)
          .uploads(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDataSources']
          >['uploads']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDataSources']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDataSources']
    >['uploads']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['uploads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDataSources']
        >['uploads']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDataSources']
              >['uploads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDataSources(params3)
          .uploads(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customDimensions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDimensions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDimensions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customDimensions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDimensions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']['post']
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
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDimensions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDimensions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customDimensions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDimensions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDimensions(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
    'PATCH',
  ] as const
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customDimensions']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customDimensions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customDimensions']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customDimensions']
          >['patch']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customDimensions']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customDimensions(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['customMetrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customMetrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['customMetrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['customMetrics']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']['post']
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
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customMetrics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customMetrics(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customMetrics(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customMetrics(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
    'PATCH',
  ] as const
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['customMetrics']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['customMetrics']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['customMetrics']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['customMetrics']
          >['patch']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['customMetrics']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .customMetrics(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['entityAdWordsLinks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityAdWordsLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityAdWordsLinks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityAdWordsLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']['post']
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
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityAdWordsLinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityAdWordsLinks(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityAdWordsLinks']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityAdWordsLinks(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityAdWordsLinks(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
    'DELETE',
  ] as const
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityAdWordsLinks(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
    'PATCH',
  ] as const
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityAdWordsLinks']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityAdWordsLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityAdWordsLinks']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityAdWordsLinks']
          >['patch']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityAdWordsLinks']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityAdWordsLinks(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['entityUserLinks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityUserLinks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityUserLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['entityUserLinks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityUserLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['entityUserLinks']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']['post']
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
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityUserLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityUserLinks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityUserLinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks/{linkId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityUserLinks']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityUserLinks']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityUserLinks(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks/{linkId}',
    'DELETE',
  ] as const
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['entityUserLinks']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['entityUserLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityUserLinks']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['entityUserLinks']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['entityUserLinks']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['entityUserLinks']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .entityUserLinks(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['profiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['profiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['profiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['profiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['profiles']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['profiles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['profiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['profiles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['profiles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['profiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['profiles']['post']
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
                ReturnType<typeof client.management.accounts>['webproperties']
              >['profiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['profiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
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
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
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
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
    'DELETE',
  ] as const
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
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
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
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
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
    'PATCH',
  ] as const
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['patch']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['entityUserLinks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .entityUserLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['entityUserLinks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .entityUserLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['entityUserLinks']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']['post']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['entityUserLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['entityUserLinks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .entityUserLinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks/{linkId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['entityUserLinks']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['entityUserLinks']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .entityUserLinks(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks/{linkId}',
    'DELETE',
  ] as const
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['entityUserLinks']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['entityUserLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['entityUserLinks']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['entityUserLinks']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['entityUserLinks']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['entityUserLinks']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .entityUserLinks(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['experiments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']['post']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .experiments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .experiments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['experiments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .experiments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .experiments(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
    'DELETE',
  ] as const
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .experiments(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
    'PATCH',
  ] as const
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['experiments']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['experiments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['experiments']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['experiments']
          >['patch']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['experiments']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .experiments(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .goals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['goals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .goals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']['post']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .goals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .goals(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['goals']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .goals(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .goals(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
    'PATCH',
  ] as const
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['goals']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['goals']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['goals']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['goals']
          >['patch']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['goals']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .goals(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .profileFilterLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['profileFilterLinks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .profileFilterLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']['post']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .profileFilterLinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .profileFilterLinks(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['profileFilterLinks']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .profileFilterLinks(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .profileFilterLinks(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
    'DELETE',
  ] as const
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .profileFilterLinks(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
    'PATCH',
  ] as const
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['profileFilterLinks']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['profileFilterLinks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['profileFilterLinks']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['profileFilterLinks']
          >['patch']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['profileFilterLinks']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .profileFilterLinks(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .unsampledReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
      >['unsampledReports']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .unsampledReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']['post']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .unsampledReports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports/{unsampledReportId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .unsampledReports(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
        >['unsampledReports']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .unsampledReports(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports/{unsampledReportId}',
    'DELETE',
  ] as const
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
          >['unsampledReports']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
    >['unsampledReports']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['profiles']
              >['unsampledReports']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.management.accounts>['webproperties']>['profiles']
            >['unsampledReports']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['unsampledReports']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.management.accounts>['webproperties']
                  >['profiles']
                >['unsampledReports']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .profiles(params3)
          .unsampledReports(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .remarketingAudiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.management.accounts>['webproperties']
      >['remarketingAudiences']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesKey(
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
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .remarketingAudiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences',
    'POST',
  ] as const
}

export function usePostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']['post']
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
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .remarketingAudiences.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdKey(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
) {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .remarketingAudiences(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.management.accounts>['webproperties']
        >['remarketingAudiences']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .remarketingAudiences(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
    'PUT',
  ] as const
}

export function usePutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .remarketingAudiences(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
    'DELETE',
  ] as const
}

export function useDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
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
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .remarketingAudiences(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdKey() {
  return [
    'management',
    '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
    'PATCH',
  ] as const
}

export function usePatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.management.accounts>['webproperties']
          >['remarketingAudiences']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.management.accounts>[0],
  params2: Parameters<ReturnType<typeof client.management.accounts>['webproperties']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.management.accounts>['webproperties']
    >['remarketingAudiences']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.management.accounts>['webproperties']
              >['remarketingAudiences']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.management.accounts>['webproperties']
            >['remarketingAudiences']
          >['patch']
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
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.management.accounts>['webproperties']
                >['remarketingAudiences']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.management
          .accounts(params)
          .webproperties(params2)
          .remarketingAudiences(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostManagementClientIdHashClientIdKey() {
  return ['management', '/management/clientId:hashClientId', 'POST'] as const
}

export function usePostManagementClientIdHashClientId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.management)['clientId:hashClientId']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.management)['clientId:hashClientId']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[0]
      options?: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostManagementClientIdHashClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.management)['clientId:hashClientId']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[0]
        options?: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[0]
            options?: Parameters<(typeof client.management)['clientId:hashClientId']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.management['clientId:hashClientId'].post(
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

export function getGetManagementSegmentsKey(
  options?: Parameters<typeof client.management.segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['management', '/management/segments', keyArgs] as const
}

export function useGetManagementSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.management.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.management.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.management.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.management.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagementSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.management.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.management.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.management.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagementSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.management.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.management.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetadataReportTypeColumnsKey(params: Parameters<typeof client.metadata>[0]) {
  return ['metadata', '/metadata/{reportType}/columns', params] as const
}

export function useGetMetadataReportTypeColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata>['columns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataReportTypeColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata(params).columns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataReportTypeColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata>['columns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataReportTypeColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata>['columns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata(params).columns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProvisioningCreateAccountTicketKey() {
  return ['provisioning', '/provisioning/createAccountTicket', 'POST'] as const
}

export function usePostProvisioningCreateAccountTicket<
  TError = Exclude<
    Awaited<ReturnType<typeof client.provisioning.createAccountTicket.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.provisioning.createAccountTicket.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.provisioning.createAccountTicket.post>[0]
      options?: Parameters<typeof client.provisioning.createAccountTicket.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProvisioningCreateAccountTicketKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.provisioning.createAccountTicket.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.provisioning.createAccountTicket.post>[0]
        options?: Parameters<typeof client.provisioning.createAccountTicket.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.provisioning.createAccountTicket.post>[0]
            options?: Parameters<typeof client.provisioning.createAccountTicket.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.provisioning.createAccountTicket.post(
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

export function getPostProvisioningCreateAccountTreeKey() {
  return ['provisioning', '/provisioning/createAccountTree', 'POST'] as const
}

export function usePostProvisioningCreateAccountTree<
  TError = Exclude<
    Awaited<ReturnType<typeof client.provisioning.createAccountTree.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.provisioning.createAccountTree.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.provisioning.createAccountTree.post>[0]
      options?: Parameters<typeof client.provisioning.createAccountTree.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProvisioningCreateAccountTreeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.provisioning.createAccountTree.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.provisioning.createAccountTree.post>[0]
        options?: Parameters<typeof client.provisioning.createAccountTree.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.provisioning.createAccountTree.post>[0]
            options?: Parameters<typeof client.provisioning.createAccountTree.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.provisioning.createAccountTree.post(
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

export function getPostUserDeletionUserDeletionRequestsUpsertKey() {
  return ['userDeletion', '/userDeletion/userDeletionRequests:upsert', 'POST'] as const
}

export function usePostUserDeletionUserDeletionRequestsUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>[0]
      options?: Parameters<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserDeletionUserDeletionRequestsUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>[0]
        options?: Parameters<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.userDeletion)['userDeletionRequests:upsert']['post']>[0]
            options?: Parameters<
              (typeof client.userDeletion)['userDeletionRequests:upsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.userDeletion['userDeletionRequests:upsert'].post(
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
