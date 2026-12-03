import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdAccountsKey() {
  return ['ad_accounts'] as const
}

export function getAdvancedAuctionKey() {
  return ['advanced_auction'] as const
}

export function getBoardsKey() {
  return ['boards'] as const
}

export function getBusinessAccessKey() {
  return ['business_access'] as const
}

export function getBusinessesKey() {
  return ['businesses'] as const
}

export function getCatalogsKey() {
  return ['catalogs'] as const
}

export function getCollaborativeCatalogsKey() {
  return ['collaborative_catalogs'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getMediaKey() {
  return ['media'] as const
}

export function getMediaLibraryKey() {
  return ['media_library'] as const
}

export function getMerchantKey() {
  return ['merchant'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getOverlayAssignmentRulesKey() {
  return ['overlay_assignment_rules'] as const
}

export function getOverlaysKey() {
  return ['overlays'] as const
}

export function getPinsKey() {
  return ['pins'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getTermsKey() {
  return ['terms'] as const
}

export function getTrendsKey() {
  return ['trends'] as const
}

export function getUserAccountKey() {
  return ['user_account'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getGetAdAccountsKey(options?: Parameters<typeof client.ad_accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts', keyArgs] as const
}

export function useGetAdAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ad_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsKey() {
  return ['ad_accounts', '/ad_accounts', 'POST'] as const
}

export function usePostAdAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ad_accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ad_accounts.post>[0]
      options?: Parameters<typeof client.ad_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ad_accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ad_accounts.post>[0]
        options?: Parameters<typeof client.ad_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ad_accounts.post>[0]
            options?: Parameters<typeof client.ad_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsEntityHistoryKey(
  options: Parameters<typeof client.ad_accounts.entity_history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/entity_history', keyArgs] as const
}

export function useGetAdAccountsEntityHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ad_accounts.entity_history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsEntityHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts.entity_history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsEntityHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ad_accounts.entity_history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsEntityHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts.entity_history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdKey(params: Parameters<typeof client.ad_accounts>[0]) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}', params] as const
}

export function useGetAdAccountsAdAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAbTestsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ab_tests', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdAbTests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAbTestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ab_tests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAbTests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAbTestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ab_tests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdAbTestsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ab_tests', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdAbTests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdAbTestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ab_tests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdAbTestsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ab_tests', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdAbTests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdAbTestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ab_tests.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAbTestsAbTestIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ab_tests/{ab_test_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdAbTestsAbTestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAbTestsAbTestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ab_tests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAbTestsAbTestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAbTestsAbTestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ab_tests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdGroupsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_groups', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdAdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ad_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ad_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdAdGroupsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_groups', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdAdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdAdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdAdGroupsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_groups', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdAdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdAdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdGroupsAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/analytics',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdAdGroupsAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdGroupsAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdAdGroupsAudienceSizingKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_groups/audience_sizing', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdAdGroupsAudienceSizing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdAdGroupsAudienceSizingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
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
              ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups.audience_sizing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdGroupsTargetingAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/targeting_analytics',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdAdGroupsTargetingAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsTargetingAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups.targeting_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdGroupsTargetingAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsTargetingAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups.targeting_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdGroupsAdGroupIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdAdGroupsAdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdGroupsAdGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles',
    'POST',
  ] as const
}

export function usePostAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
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
                ReturnType<typeof client.ad_accounts>['ad_groups']
              >['dynamic_titles']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['ad_groups']
              >['dynamic_titles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .dynamic_titles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles/csv',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['csv']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['csv']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['csv']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['csv']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .dynamic_titles.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['csv']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['csv']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['csv']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['csv']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .dynamic_titles.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles/status',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['ad_groups']
      >['dynamic_titles']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .dynamic_titles.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['ad_groups']
      >['dynamic_titles']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .dynamic_titles.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles/uploads',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['uploads']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['uploads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['ad_groups']
      >['dynamic_titles']['uploads']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['uploads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .dynamic_titles.uploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['uploads']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['uploads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['ad_groups']
      >['dynamic_titles']['uploads']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['dynamic_titles']['uploads']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .dynamic_titles.uploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/publisher_blocklists',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['publisher_blocklists']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['publisher_blocklists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['publisher_blocklists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['publisher_blocklists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .publisher_blocklists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['publisher_blocklists']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['publisher_blocklists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['publisher_blocklists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['publisher_blocklists']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .publisher_blocklists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/publisher_blocklists',
    'PATCH',
  ] as const
}

export function usePatchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['publisher_blocklists']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['publisher_blocklists']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ad_groups']
          >['publisher_blocklists']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ad_groups']
          >['publisher_blocklists']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']
            >['publisher_blocklists']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ad_groups']
          >['publisher_blocklists']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ad_groups']
          >['publisher_blocklists']['patch']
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
                ReturnType<typeof client.ad_accounts>['ad_groups']
              >['publisher_blocklists']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['ad_groups']
              >['publisher_blocklists']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_groups(params2)
          .publisher_blocklists.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdAdPreviewsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_previews', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdAdPreviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdAdPreviewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ad_previews.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdAdsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdAdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_accounts(params).ads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdAdsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdAdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_accounts(params).ads.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdsAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads/analytics', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdAdsAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ads.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdsAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ads.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdsTargetingAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ads/targeting_analytics',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdAdsTargetingAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsTargetingAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ads.targeting_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdsTargetingAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsTargetingAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ads.targeting_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdsAdIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads/{ad_id}', params, params2] as const
}

export function useGetAdAccountsAdAccountIdAdsAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsAdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ads(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdsAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsAdIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ads(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdsCreditDiscountsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ads_credit/discounts',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdAdsCreditDiscounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsCreditDiscountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ads_credit.discounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdsCreditDiscounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdsCreditDiscountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ads_credit.discounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdAdsCreditRedeemKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads_credit/redeem', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdAdsCreditRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdAdsCreditRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']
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
              ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ads_credit.redeem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAdvertiserDefinedEventsKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/advertiser_defined_events', params] as const
}

export function useGetAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdvertiserDefinedEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .advertiser_defined_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAdvertiserDefinedEventsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .advertiser_defined_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdAdvertiserDefinedEventsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/advertiser_defined_events', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdAdvertiserDefinedEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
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
              ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .advertiser_defined_events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdAccountsAdAccountIdAdvertiserDefinedEventsKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/advertiser_defined_events',
    'DELETE',
  ] as const
}

export function useDeleteAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdAccountsAdAccountIdAdvertiserDefinedEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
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
              ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .advertiser_defined_events.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdAdvertiserDefinedEventsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/advertiser_defined_events', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdAdvertiserDefinedEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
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
              ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .advertiser_defined_events.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAllowedDomainsKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/allowed_domains', params] as const
}

export function useGetAdAccountsAdAccountIdAllowedDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAllowedDomainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).allowed_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAllowedDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAllowedDomainsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).allowed_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/analytics', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAudienceInsightsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/audience_insights', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdAudienceInsights<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAudienceInsightsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .audience_insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAudienceInsights<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAudienceInsightsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .audience_insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAudiencesKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/audiences', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdAudiences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAudiencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).audiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAudiences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAudiencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).audiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdAudiencesKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/audiences', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdAudiences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdAudiencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .audiences.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdAudiencesAdAccountsSharedKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audiences/ad_accounts/shared',
    'PATCH',
  ] as const
}

export function usePatchAdAccountsAdAccountIdAudiencesAdAccountsShared<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdAudiencesAdAccountsSharedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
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
              ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .audiences.ad_accounts.shared.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdAudiencesBusinessesSharedKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audiences/businesses/shared',
    'PATCH',
  ] as const
}

export function usePatchAdAccountsAdAccountIdAudiencesBusinessesShared<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdAudiencesBusinessesSharedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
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
              ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .audiences.businesses.shared.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAudiencesSharedAccountsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audiences/shared/accounts',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdAudiencesSharedAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAudiencesSharedAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .audiences.shared.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAudiencesSharedAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAudiencesSharedAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .audiences.shared.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdAudiencesAudienceIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audiences/{audience_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdAudiencesAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAudiencesAudienceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .audiences(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdAudiencesAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdAudiencesAudienceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .audiences(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdAudiencesAudienceIdKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/audiences/{audience_id}', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdAudiencesAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdAudiencesAudienceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .audiences(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdBidFloorKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/bid_floor', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdBidFloor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdBidFloorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .bid_floor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoice']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/billing_invoice/{billing_invoice_id}/download',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoice']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .billing_invoice(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoice']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .billing_invoice(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdBillingInvoicesKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/billing_invoices', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdBillingInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdBillingInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).billing_invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdBillingInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdBillingInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).billing_invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdBillingProfilesKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/billing_profiles', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdBillingProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdBillingProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).billing_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdBillingProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdBillingProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).billing_profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdBulkDownloadKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/bulk/download', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdBulkDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdBulkDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['bulk']['download']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .bulk.download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdBulkUpsertKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/bulk/upsert', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdBulkUpsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdBulkUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .bulk.upsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdBulkBulkRequestIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['bulk']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/bulk/{bulk_request_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdBulkBulkRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['bulk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdBulkBulkRequestIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).bulk(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdBulkBulkRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['bulk']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdBulkBulkRequestIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).bulk(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdCampaignAdPreviewKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaign_ad_preview',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdCampaignAdPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignAdPreviewKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaign_ad_preview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdCampaignAdPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignAdPreviewKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaign_ad_preview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdCampaignAdPreviewKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaign_ad_preview', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdCampaignAdPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdCampaignAdPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']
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
              ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaign_ad_preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdAccountsAdAccountIdCampaignAdPreviewKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaign_ad_preview', 'DELETE'] as const
}

export function useDeleteAdAccountsAdAccountIdCampaignAdPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdAccountsAdAccountIdCampaignAdPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']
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
              ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaign_ad_preview.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdCampaignsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaigns', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdCampaignsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaigns', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdCampaignsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaigns', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaigns.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdCampaignsAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaigns/analytics',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdCampaignsAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaigns.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdCampaignsAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaigns.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdCampaignsDeliveryEstimatesKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaigns/delivery_estimates',
    'POST',
  ] as const
}

export function usePostAdAccountsAdAccountIdCampaignsDeliveryEstimates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdCampaignsDeliveryEstimatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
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
              ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaigns.delivery_estimates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdCampaignsTargetingAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaigns/targeting_analytics',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdCampaignsTargetingAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignsTargetingAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaigns.targeting_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdCampaignsTargetingAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignsTargetingAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaigns.targeting_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdCampaignsCampaignIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaigns/{campaign_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignsCampaignIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaigns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCampaignsCampaignIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .campaigns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdConversionDeletionRequestsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_deletion_requests',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdConversionDeletionRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionDeletionRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_deletion_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdConversionDeletionRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionDeletionRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_deletion_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdConversionDeletionRequestsKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_deletion_requests',
    'POST',
  ] as const
}

export function usePostAdAccountsAdAccountIdConversionDeletionRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdConversionDeletionRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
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
              ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_deletion_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdConversionDeletionRequestsRequestIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_deletion_requests/{request_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdConversionDeletionRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionDeletionRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_deletion_requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdConversionDeletionRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionDeletionRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_deletion_requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdAccountsAdAccountIdConversionDeletionRequestsRequestIdKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_deletion_requests/{request_id}',
    'DELETE',
  ] as const
}

export function useDeleteAdAccountsAdAccountIdConversionDeletionRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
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
            ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdAccountsAdAccountIdConversionDeletionRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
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
            ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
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
                ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_deletion_requests(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdConversionEqsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/conversion_eqs', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdConversionEqs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionEqsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).conversion_eqs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdConversionEqs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionEqsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).conversion_eqs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdConversionSegmentsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/conversion_segments', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdConversionSegments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['conversion_segments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdConversionSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['conversion_segments']['post']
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
              ReturnType<typeof client.ad_accounts>['conversion_segments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['conversion_segments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_segments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_segments/{conversion_segment_id}',
    'DELETE',
  ] as const
}

export function useDeleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_segments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_segments/{conversion_segment_id}',
    'PATCH',
  ] as const
}

export function usePatchAdAccountsAdAccountIdConversionSegmentsConversionSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_segments(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdConversionTagsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/conversion_tags', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdConversionTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).conversion_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdConversionTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).conversion_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdConversionTagsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/conversion_tags', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdConversionTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdConversionTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['conversion_tags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdConversionTagsOcpmEligibleKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_tags/ocpm_eligible',
    params,
  ] as const
}

export function useGetAdAccountsAdAccountIdConversionTagsOcpmEligible<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionTagsOcpmEligibleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_tags.ocpm_eligible.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdConversionTagsOcpmEligible<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionTagsOcpmEligibleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_tags.ocpm_eligible.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdConversionTagsPageVisitKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_tags/page_visit',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdConversionTagsPageVisit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionTagsPageVisitKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_tags.page_visit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdConversionTagsPageVisit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionTagsPageVisitKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_tags.page_visit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdConversionTagsConversionTagIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_tags/{conversion_tag_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdConversionTagsConversionTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionTagsConversionTagIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_tags(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdConversionTagsConversionTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdConversionTagsConversionTagIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .conversion_tags(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdCustomerListsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_lists', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdCustomerLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCustomerListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).customer_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdCustomerLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCustomerListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).customer_lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdCustomerListsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_lists', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdCustomerLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdCustomerListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdCustomerListsCustomerListIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdCustomerListsCustomerListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCustomerListsCustomerListIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_lists(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdCustomerListsCustomerListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCustomerListsCustomerListIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_lists(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdCustomerListsCustomerListIdKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}',
    'PATCH',
  ] as const
}

export function usePatchAdAccountsAdAccountIdCustomerListsCustomerListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdCustomerListsCustomerListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_lists(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads',
    'POST',
  ] as const
}

export function usePostAdAccountsAdAccountIdCustomerListsCustomerListIdUploads<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_lists(params2)
          .uploads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
  >[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads/{customer_list_upload_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdKey(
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
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_lists(params2)
          .uploads(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdKey(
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
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_lists(params2)
          .uploads(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRunKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads/{customer_list_upload_id}/run',
    'POST',
  ] as const
}

export function usePostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
        >['run']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
            >['run']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
          >['run']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
          >['run']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
            >['run']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
          >['run']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
          >['run']['post']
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
                ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
              >['run']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
              >['run']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_lists(params2)
          .uploads(params3)
          .run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdCustomerSegmentsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_segments', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdCustomerSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCustomerSegmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdCustomerSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdCustomerSegmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdCustomerSegmentsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_segments', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdCustomerSegments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdCustomerSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['customer_segments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_segments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdCustomerSegmentsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_segments', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdCustomerSegments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdCustomerSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['customer_segments']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .customer_segments.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdEventsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/events', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['events']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_accounts(params).events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdInsightsAudiencesKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/insights/audiences', params] as const
}

export function useGetAdAccountsAdAccountIdInsightsAudiences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdInsightsAudiencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .insights.audiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdInsightsAudiences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdInsightsAudiencesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .insights.audiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdKeywordsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/keywords', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdKeywordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).keywords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdKeywordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).keywords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdKeywordsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/keywords', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdKeywordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .keywords.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdKeywordsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/keywords', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdKeywordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .keywords.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdKeywordsMetricsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/keywords/metrics', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdKeywordsMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdKeywordsMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).keywords.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdKeywordsMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdKeywordsMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).keywords.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdLabelsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLabelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLabelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdLabelsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_accounts(params).labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdLabelsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_accounts(params).labels.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdLabelsLabelIdApplyKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels/{label_id}/apply', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdLabelsLabelIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdLabelsLabelIdApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .labels(params2)
          .apply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdLabelsLabelIdRemoveKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels/{label_id}/remove', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdLabelsLabelIdRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdLabelsLabelIdRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .labels(params2)
          .remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdLeadFormsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/lead_forms', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdLeadForms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadFormsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).lead_forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdLeadForms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadFormsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).lead_forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdLeadFormsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/lead_forms', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdLeadForms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdLeadFormsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .lead_forms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdLeadFormsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/lead_forms', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdLeadForms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdLeadFormsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .lead_forms.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdLeadFormsLeadFormIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/lead_forms/{lead_form_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdLeadFormsLeadFormId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadFormsLeadFormIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .lead_forms(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdLeadFormsLeadFormId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadFormsLeadFormIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .lead_forms(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdLeadFormsLeadFormIdTestKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/lead_forms/{lead_form_id}/test',
    'POST',
  ] as const
}

export function usePostAdAccountsAdAccountIdLeadFormsLeadFormIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdLeadFormsLeadFormIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .lead_forms(params2)
          .test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdLeadsSubscriptionsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/leads/subscriptions',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdLeadsSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadsSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .leads.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdLeadsSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadsSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .leads.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdLeadsSubscriptionsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/leads/subscriptions', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdLeadsSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdLeadsSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']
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
              ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .leads.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/leads/subscriptions/{subscription_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .leads.subscriptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .leads.subscriptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/leads/subscriptions/{subscription_id}',
    'DELETE',
  ] as const
}

export function useDeleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .leads.subscriptions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdLeadsExportKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/leads_export', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdLeadsExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdLeadsExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .leads_export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdLeadsExportLeadsExportIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/leads_export/{leads_export_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdLeadsExportLeadsExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadsExportLeadsExportIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .leads_export(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdLeadsExportLeadsExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdLeadsExportLeadsExportIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .leads_export(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdMmmReportsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/mmm_reports', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdMmmReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdMmmReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).mmm_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdMmmReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdMmmReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).mmm_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdMmmReportsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/mmm_reports', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdMmmReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdMmmReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .mmm_reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdMsotEventsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/msot/events', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdMsotEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdMsotEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .msot.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdOrderLinesKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/order_lines', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdOrderLines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdOrderLinesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).order_lines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdOrderLines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdOrderLinesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).order_lines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdOrderLinesOrderLineIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/order_lines/{order_line_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdOrderLinesOrderLineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdOrderLinesOrderLineIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .order_lines(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdOrderLinesOrderLineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdOrderLinesOrderLineIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .order_lines(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdPinsAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/pins/analytics', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdPinsAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPinsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).pins.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdPinsAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPinsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).pins.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdProductGroupPromotionsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/product_group_promotions',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdProductGroupPromotions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdProductGroupPromotionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .product_group_promotions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdProductGroupPromotions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdProductGroupPromotionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .product_group_promotions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdProductGroupPromotionsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/product_group_promotions', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdProductGroupPromotions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdProductGroupPromotionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']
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
              ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .product_group_promotions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdProductGroupPromotionsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/product_group_promotions', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdProductGroupPromotions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdProductGroupPromotionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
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
              ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .product_group_promotions.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/product_group_promotions/{product_group_promotion_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .product_group_promotions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .product_group_promotions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdProductGroupsAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/product_groups/analytics',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdProductGroupsAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdProductGroupsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .product_groups.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdProductGroupsAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdProductGroupsAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .product_groups.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdPromotionAppliedEntitiesKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/promotion_applied_entities',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdPromotionAppliedEntities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPromotionAppliedEntitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .promotion_applied_entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdPromotionAppliedEntities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPromotionAppliedEntitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .promotion_applied_entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdPromotionsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/promotions', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPromotionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).promotions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPromotionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).promotions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdPromotionsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/promotions', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdPromotionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .promotions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdPromotionsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/promotions', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdPromotionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .promotions.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdPromotionsPromotionIdKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/promotions/{promotion_id}',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdPromotionsPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPromotionsPromotionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .promotions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdPromotionsPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPromotionsPromotionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .promotions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdAccountsAdAccountIdPromotionsPromotionIdKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/promotions/{promotion_id}',
    'DELETE',
  ] as const
}

export function useDeleteAdAccountsAdAccountIdPromotionsPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdAccountsAdAccountIdPromotionsPromotionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .promotions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdPublisherBlocklistsKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/publisher_blocklists', params] as const
}

export function useGetAdAccountsAdAccountIdPublisherBlocklists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPublisherBlocklistsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .publisher_blocklists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdPublisherBlocklists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdPublisherBlocklistsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .publisher_blocklists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdPublisherBlocklistsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/publisher_blocklists', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdPublisherBlocklists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdPublisherBlocklistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']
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
              ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .publisher_blocklists.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdReportsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/reports', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdReportsKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/reports', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ad_accounts(params).reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdReportsBrandCategorySkuKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/reports/brand_category_sku',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdReportsBrandCategorySku<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdReportsBrandCategorySkuKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .reports.brand_category_sku.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdReportsBrandCategorySku<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdReportsBrandCategorySkuKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .reports.brand_category_sku.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdReportsBrandCategorySkuKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/reports/brand_category_sku', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdReportsBrandCategorySku<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdReportsBrandCategorySkuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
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
              ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .reports.brand_category_sku.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdAccountsAdAccountIdSandboxKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/sandbox', 'DELETE'] as const
}

export function useDeleteAdAccountsAdAccountIdSandbox<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdAccountsAdAccountIdSandboxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .sandbox.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdSchedulesKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/schedules', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSchedulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdSchedulesKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/schedules', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .schedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdSchedulesKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/schedules', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .schedules.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdSsioAccountsKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ssio/accounts', params] as const
}

export function useGetAdAccountsAdAccountIdSsioAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSsioAccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ssio.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdSsioAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSsioAccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ssio.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdSsioInsertionOrdersKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ssio/insertion_orders', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdSsioInsertionOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdSsioInsertionOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']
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
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ssio.insertion_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdSsioInsertionOrdersKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ssio/insertion_orders', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdSsioInsertionOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdSsioInsertionOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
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
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .ssio.insertion_orders.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdSsioInsertionOrdersStatusKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ssio/insertion_orders/status',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdSsioInsertionOrdersStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSsioInsertionOrdersStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ssio.insertion_orders.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdSsioInsertionOrdersStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSsioInsertionOrdersStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ssio.insertion_orders.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ssio/insertion_orders/{pin_order_id}/status',
    params,
    params2,
  ] as const
}

export function useGetAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ssio.insertion_orders(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .ssio.insertion_orders(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdSsioOrderLinesKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ssio/order_lines', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdSsioOrderLines<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSsioOrderLinesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ssio.order_lines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdSsioOrderLines<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdSsioOrderLinesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).ssio.order_lines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdTargetingAnalyticsKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/targeting_analytics',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdTargetingAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdTargetingAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .targeting_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdTargetingAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdTargetingAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .targeting_analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdTargetingTemplatesKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/targeting_templates',
    params,
    keyArgs,
  ] as const
}

export function useGetAdAccountsAdAccountIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdTargetingTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .targeting_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdTargetingTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ad_accounts(params)
          .targeting_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdTargetingTemplatesKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/targeting_templates', 'POST'] as const
}

export function usePostAdAccountsAdAccountIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['targeting_templates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdTargetingTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['targeting_templates']['post']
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
              ReturnType<typeof client.ad_accounts>['targeting_templates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['targeting_templates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .targeting_templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAdAccountsAdAccountIdTargetingTemplatesKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/targeting_templates', 'PATCH'] as const
}

export function usePatchAdAccountsAdAccountIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdAccountsAdAccountIdTargetingTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']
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
              ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .targeting_templates.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdTemplatesKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/templates', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdAccountsAdAccountIdTemplatesTemplateIdReportsKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/templates/{template_id}/reports',
    'POST',
  ] as const
}

export function usePostAdAccountsAdAccountIdTemplatesTemplateIdReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdAccountsAdAccountIdTemplatesTemplateIdReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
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
              ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ad_accounts(params)
          .templates(params2)
          .reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdAccountsAdAccountIdTermsOfServiceKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/terms_of_service', params, keyArgs] as const
}

export function useGetAdAccountsAdAccountIdTermsOfService<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdTermsOfServiceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).terms_of_service.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdAccountsAdAccountIdTermsOfService<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdAccountsAdAccountIdTermsOfServiceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ad_accounts(params).terms_of_service.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdvancedAuctionItemsGetKey() {
  return ['advanced_auction', '/advanced_auction/items/get', 'POST'] as const
}

export function usePostAdvancedAuctionItemsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.advanced_auction.items.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.advanced_auction.items.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.advanced_auction.items.get.post>[0]
      options?: Parameters<typeof client.advanced_auction.items.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdvancedAuctionItemsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.advanced_auction.items.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.advanced_auction.items.get.post>[0]
        options?: Parameters<typeof client.advanced_auction.items.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.advanced_auction.items.get.post>[0]
            options?: Parameters<typeof client.advanced_auction.items.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.advanced_auction.items.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdvancedAuctionItemsSubmitKey() {
  return ['advanced_auction', '/advanced_auction/items/submit', 'POST'] as const
}

export function usePostAdvancedAuctionItemsSubmit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.advanced_auction.items.submit.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.advanced_auction.items.submit.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.advanced_auction.items.submit.post>[0]
      options?: Parameters<typeof client.advanced_auction.items.submit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdvancedAuctionItemsSubmitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.advanced_auction.items.submit.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.advanced_auction.items.submit.post>[0]
        options?: Parameters<typeof client.advanced_auction.items.submit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.advanced_auction.items.submit.post>[0]
            options?: Parameters<typeof client.advanced_auction.items.submit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.advanced_auction.items.submit.post(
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

export function getGetBoardsKey(options?: Parameters<typeof client.boards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards', keyArgs] as const
}

export function useGetBoards<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.boards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoards<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.boards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBoardsKey() {
  return ['boards', '/boards', 'POST'] as const
}

export function usePostBoards<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.boards.post>[0]
      options?: Parameters<typeof client.boards.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.boards.post>[0]
        options?: Parameters<typeof client.boards.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.boards.post>[0]
            options?: Parameters<typeof client.boards.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsBoardIdKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{board_id}', params, keyArgs] as const
}

export function useGetBoardsBoardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsBoardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBoardsBoardIdKey() {
  return ['boards', '/boards/{board_id}', 'DELETE'] as const
}

export function useDeleteBoardsBoardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBoardsBoardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBoardsBoardIdKey() {
  return ['boards', '/boards/{board_id}', 'PATCH'] as const
}

export function usePatchBoardsBoardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.boards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBoardsBoardIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.boards>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.boards>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.boards>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsBoardIdPinsKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{board_id}/pins', params, keyArgs] as const
}

export function useGetBoardsBoardIdPins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdPinsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsBoardIdPins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdPinsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBoardsBoardIdSectionsKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{board_id}/sections', params, keyArgs] as const
}

export function useGetBoardsBoardIdSections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['sections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdSectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsBoardIdSections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.boards>['sections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdSectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.boards(params).sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBoardsBoardIdSectionsKey() {
  return ['boards', '/boards/{board_id}/sections', 'POST'] as const
}

export function usePostBoardsBoardIdSections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.boards>['sections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['sections']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBoardsBoardIdSectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.boards>['sections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.boards>['sections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.boards>['sections']['post']>[0]
            options?: Parameters<ReturnType<typeof client.boards>['sections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.boards(params).sections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBoardsBoardIdSectionsSectionIdKey() {
  return ['boards', '/boards/{board_id}/sections/{section_id}', 'DELETE'] as const
}

export function useDeleteBoardsBoardIdSectionsSectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBoardsBoardIdSectionsSectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.boards>['sections']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .sections(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBoardsBoardIdSectionsSectionIdKey() {
  return ['boards', '/boards/{board_id}/sections/{section_id}', 'PATCH'] as const
}

export function usePatchBoardsBoardIdSectionsSectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBoardsBoardIdSectionsSectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.boards>['sections']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .boards(params)
          .sections(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBoardsBoardIdSectionsSectionIdPinsKey(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{board_id}/sections/{section_id}/pins',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBoardsBoardIdSectionsSectionIdPins<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdSectionsSectionIdPinsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .boards(params)
          .sections(params2)
          .pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoardsBoardIdSectionsSectionIdPins<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBoardsBoardIdSectionsSectionIdPinsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .boards(params)
          .sections(params2)
          .pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsKey() {
  return [
    'business_access',
    '/business_access/business_hierarchy/{business_hierarchy_id}/brand_accounts',
    'POST',
  ] as const
}

export function usePostBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.business_access.business_hierarchy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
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
              ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.business_access
          .business_hierarchy(params)
          .brand_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountIdKey() {
  return [
    'business_access',
    '/business_access/business_hierarchy/{business_hierarchy_id}/brand_accounts/{brand_account_id}',
    'PATCH',
  ] as const
}

export function usePatchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.business_access.business_hierarchy>[0],
  params2: Parameters<
    ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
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
            ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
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
    getPatchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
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
            ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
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
                ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.business_access
          .business_hierarchy(params)
          .brand_accounts(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessActionKey() {
  return [
    'business_access',
    '/business_access/business_rmn_invites/{business_relationship_invite_id}/auth_process_action',
    'POST',
  ] as const
}

export function usePostBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.business_access.business_rmn_invites
        >['auth_process_action']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.business_access.business_rmn_invites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.business_access.business_rmn_invites
            >['auth_process_action']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.business_access.business_rmn_invites
          >['auth_process_action']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.business_access.business_rmn_invites
          >['auth_process_action']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.business_access.business_rmn_invites
            >['auth_process_action']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.business_access.business_rmn_invites
          >['auth_process_action']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.business_access.business_rmn_invites
          >['auth_process_action']['post']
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
                typeof client.business_access.business_rmn_invites
              >['auth_process_action']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.business_access.business_rmn_invites
              >['auth_process_action']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.business_access
          .business_rmn_invites(params)
          .auth_process_action.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesEmployersKey(
  options?: Parameters<typeof client.businesses.employers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/employers', keyArgs] as const
}

export function useGetBusinessesEmployers<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.employers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.businesses.employers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.businesses.employers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesEmployersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.businesses.employers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses.employers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesEmployers<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.employers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.businesses.employers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.businesses.employers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesEmployersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.businesses.employers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses.employers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchBusinessesInvitesKey() {
  return ['businesses', '/businesses/invites', 'PATCH'] as const
}

export function usePatchBusinessesInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.invites.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.businesses.invites.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.businesses.invites.patch>[0]
      options?: Parameters<typeof client.businesses.invites.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesInvitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.businesses.invites.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.businesses.invites.patch>[0]
        options?: Parameters<typeof client.businesses.invites.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.businesses.invites.patch>[0]
            options?: Parameters<typeof client.businesses.invites.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.businesses.invites.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdAdAccountRequestsKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['ad_account_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/ad_account_requests', params, keyArgs] as const
}

export function useGetBusinessesBusinessIdAdAccountRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['ad_account_requests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAdAccountRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .ad_account_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdAdAccountRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['ad_account_requests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAdAccountRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .ad_account_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBusinessesBusinessIdAdAccountRequestsAcceptKey() {
  return ['businesses', '/businesses/{business_id}/ad_account_requests/accept', 'POST'] as const
}

export function usePostBusinessesBusinessIdAdAccountRequestsAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesBusinessIdAdAccountRequestsAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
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
              ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .ad_account_requests.accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessesBusinessIdAdAccountRequestsRejectKey() {
  return ['businesses', '/businesses/{business_id}/ad_account_requests/reject', 'POST'] as const
}

export function usePostBusinessesBusinessIdAdAccountRequestsReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesBusinessIdAdAccountRequestsRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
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
              ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .ad_account_requests.reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdAnalyticsKey(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<ReturnType<typeof client.businesses>['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/analytics', params, keyArgs] as const
}

export function useGetBusinessesBusinessIdAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.businesses>['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.businesses>['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdAnalyticsAggregatedTimelineKey(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<
    ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/analytics/aggregated_timeline',
    params,
    keyArgs,
  ] as const
}

export function useGetBusinessesBusinessIdAnalyticsAggregatedTimeline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAnalyticsAggregatedTimelineKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .analytics.aggregated_timeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdAnalyticsAggregatedTimeline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAnalyticsAggregatedTimelineKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .analytics.aggregated_timeline.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBusinessesBusinessIdAssetGroupsKey() {
  return ['businesses', '/businesses/{business_id}/asset_groups', 'POST'] as const
}

export function usePostBusinessesBusinessIdAssetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesBusinessIdAssetGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .asset_groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBusinessesBusinessIdAssetGroupsKey() {
  return ['businesses', '/businesses/{business_id}/asset_groups', 'DELETE'] as const
}

export function useDeleteBusinessesBusinessIdAssetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBusinessesBusinessIdAssetGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .asset_groups.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessesBusinessIdAssetGroupsKey() {
  return ['businesses', '/businesses/{business_id}/asset_groups', 'PATCH'] as const
}

export function usePatchBusinessesBusinessIdAssetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesBusinessIdAssetGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .asset_groups.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdAssetsKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/assets', params, keyArgs] as const
}

export function useGetBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['assets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAssetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['assets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAssetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdAssetsAssetIdMembersKey(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/assets/{asset_id}/members',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBusinessesBusinessIdAssetsAssetIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAssetsAssetIdMembersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .assets(params2)
          .members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdAssetsAssetIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAssetsAssetIdMembersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .assets(params2)
          .members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdAssetsAssetIdPartnersKey(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/assets/{asset_id}/partners',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBusinessesBusinessIdAssetsAssetIdPartners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAssetsAssetIdPartnersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .assets(params2)
          .partners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdAssetsAssetIdPartners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAssetsAssetIdPartnersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .assets(params2)
          .partners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdAudiencesKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['audiences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/audiences', params, keyArgs] as const
}

export function useGetBusinessesBusinessIdAudiences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['audiences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAudiencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).audiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdAudiences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['audiences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAudiencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).audiences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchBusinessesBusinessIdAudiencesAdAccountsSharedKey() {
  return ['businesses', '/businesses/{business_id}/audiences/ad_accounts/shared', 'PATCH'] as const
}

export function usePatchBusinessesBusinessIdAudiencesAdAccountsShared<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesBusinessIdAudiencesAdAccountsSharedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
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
              ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .audiences.ad_accounts.shared.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessesBusinessIdAudiencesBusinessesSharedKey() {
  return ['businesses', '/businesses/{business_id}/audiences/businesses/shared', 'PATCH'] as const
}

export function usePatchBusinessesBusinessIdAudiencesBusinessesShared<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesBusinessIdAudiencesBusinessesSharedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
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
              ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .audiences.businesses.shared.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdAudiencesSharedAccountsKey(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<
    ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/audiences/shared/accounts',
    params,
    keyArgs,
  ] as const
}

export function useGetBusinessesBusinessIdAudiencesSharedAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAudiencesSharedAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .audiences.shared.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdAudiencesSharedAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdAudiencesSharedAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .audiences.shared.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdInvitesKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['invites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/invites', params, keyArgs] as const
}

export function useGetBusinessesBusinessIdInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['invites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdInvitesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).invites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['invites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdInvitesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).invites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBusinessesBusinessIdInvitesKey() {
  return ['businesses', '/businesses/{business_id}/invites', 'POST'] as const
}

export function usePostBusinessesBusinessIdInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesBusinessIdInvitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.businesses(params).invites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBusinessesBusinessIdInvitesKey() {
  return ['businesses', '/businesses/{business_id}/invites', 'DELETE'] as const
}

export function useDeleteBusinessesBusinessIdInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBusinessesBusinessIdInvitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .invites.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessesBusinessIdInvitesAssetsAccessKey() {
  return ['businesses', '/businesses/{business_id}/invites/assets/access', 'POST'] as const
}

export function usePostBusinessesBusinessIdInvitesAssetsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['invites']['assets']['access']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['invites']['assets']['access']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesBusinessIdInvitesAssetsAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['invites']['assets']['access']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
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
              ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .invites.assets.access.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdMembersKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/members', params, keyArgs] as const
}

export function useGetBusinessesBusinessIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBusinessesBusinessIdMembersKey() {
  return ['businesses', '/businesses/{business_id}/members', 'DELETE'] as const
}

export function useDeleteBusinessesBusinessIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBusinessesBusinessIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .members.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessesBusinessIdMembersKey() {
  return ['businesses', '/businesses/{business_id}/members', 'PATCH'] as const
}

export function usePatchBusinessesBusinessIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesBusinessIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.businesses(params).members.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBusinessesBusinessIdMembersAssetsAccessKey() {
  return ['businesses', '/businesses/{business_id}/members/assets/access', 'DELETE'] as const
}

export function useDeleteBusinessesBusinessIdMembersAssetsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBusinessesBusinessIdMembersAssetsAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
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
              ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .members.assets.access.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessesBusinessIdMembersAssetsAccessKey() {
  return ['businesses', '/businesses/{business_id}/members/assets/access', 'PATCH'] as const
}

export function usePatchBusinessesBusinessIdMembersAssetsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesBusinessIdMembersAssetsAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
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
              ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .members.assets.access.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdMembersMemberIdAssetsKey(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['members']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/members/{member_id}/assets',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBusinessesBusinessIdMembersMemberIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdMembersMemberIdAssetsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .members(params2)
          .assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdMembersMemberIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['members']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdMembersMemberIdAssetsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .members(params2)
          .assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdPartnersKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['partners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/partners', params, keyArgs] as const
}

export function useGetBusinessesBusinessIdPartners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['partners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdPartnersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).partners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdPartners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.businesses>['partners']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdPartnersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).partners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBusinessesBusinessIdPartnersKey() {
  return ['businesses', '/businesses/{business_id}/partners', 'DELETE'] as const
}

export function useDeleteBusinessesBusinessIdPartners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBusinessesBusinessIdPartnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .partners.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBusinessesBusinessIdPartnersAssetsKey() {
  return ['businesses', '/businesses/{business_id}/partners/assets', 'DELETE'] as const
}

export function useDeleteBusinessesBusinessIdPartnersAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['partners']['assets']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBusinessesBusinessIdPartnersAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['partners']['assets']['delete']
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
              ReturnType<typeof client.businesses>['partners']['assets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['partners']['assets']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .partners.assets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessesBusinessIdPartnersAssetsKey() {
  return ['businesses', '/businesses/{business_id}/partners/assets', 'PATCH'] as const
}

export function usePatchBusinessesBusinessIdPartnersAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesBusinessIdPartnersAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['partners']['assets']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .partners.assets.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessesBusinessIdPartnersPartnerIdAdAccountRequestKey() {
  return [
    'businesses',
    '/businesses/{business_id}/partners/{partner_id}/ad_account_request',
    'POST',
  ] as const
}

export function usePostBusinessesBusinessIdPartnersPartnerIdAdAccountRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_request']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.businesses>['partners']
            >['ad_account_request']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_request']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_request']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesBusinessIdPartnersPartnerIdAdAccountRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.businesses>['partners']
            >['ad_account_request']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_request']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_request']['post']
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
                ReturnType<typeof client.businesses>['partners']
              >['ad_account_request']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.businesses>['partners']
              >['ad_account_request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .partners(params2)
          .ad_account_request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdKey() {
  return [
    'businesses',
    '/businesses/{business_id}/partners/{partner_id}/ad_account_requests/{agency_owned_ad_account_request_id}',
    'DELETE',
  ] as const
}

export function useDeleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
            ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
    getDeleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
            ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
                ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .partners(params2)
          .ad_account_requests(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdKey() {
  return [
    'businesses',
    '/businesses/{business_id}/partners/{partner_id}/ad_account_requests/{agency_owned_ad_account_request_id}',
    'PATCH',
  ] as const
}

export function usePatchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
            ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
    getPatchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
            ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
                ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .partners(params2)
          .ad_account_requests(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdPartnersPartnerIdAssetsKey(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/partners/{partner_id}/assets',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBusinessesBusinessIdPartnersPartnerIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdPartnersPartnerIdAssetsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .partners(params2)
          .assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdPartnersPartnerIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdPartnersPartnerIdAssetsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .partners(params2)
          .assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBusinessesBusinessIdRequestsAssetsAccessKey() {
  return ['businesses', '/businesses/{business_id}/requests/assets/access', 'POST'] as const
}

export function usePostBusinessesBusinessIdRequestsAssetsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['requests']['assets']['access']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['requests']['assets']['access']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesBusinessIdRequestsAssetsAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.businesses>['requests']['assets']['access']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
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
              ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .requests.assets.access.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdRmnContractsContractIdKey(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/rmn/contracts/{contract_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBusinessesBusinessIdRmnContractsContractId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdRmnContractsContractIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .rmn.contracts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdRmnContractsContractId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdRmnContractsContractIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .rmn.contracts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchBusinessesBusinessIdRmnContractsContractIdProcessKey() {
  return [
    'businesses',
    '/businesses/{business_id}/rmn/contracts/{contract_id}/process',
    'PATCH',
  ] as const
}

export function usePatchBusinessesBusinessIdRmnContractsContractIdProcess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesBusinessIdRmnContractsContractIdProcessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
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
                ReturnType<typeof client.businesses>['rmn']['contracts']
              >['process']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.businesses>['rmn']['contracts']
              >['process']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .rmn.contracts(params2)
          .process.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsKey(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['allowed_domains']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/rmn/partners/{partner_id}/allowed_domains',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['allowed_domains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.businesses>['rmn']['partners']
            >['allowed_domains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['allowed_domains']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsKey(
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
              ReturnType<typeof client.businesses>['rmn']['partners']
            >['allowed_domains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .rmn.partners(params2)
          .allowed_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['allowed_domains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.businesses>['rmn']['partners']
            >['allowed_domains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['allowed_domains']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsKey(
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
              ReturnType<typeof client.businesses>['rmn']['partners']
            >['allowed_domains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .rmn.partners(params2)
          .allowed_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryKey(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.businesses>['rmn']['partners']
    >['contracts']['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/rmn/partners/{partner_id}/contracts/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['contracts']['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.businesses>['rmn']['partners']
            >['contracts']['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.businesses>['rmn']['partners']
      >['contracts']['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryKey(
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
              ReturnType<typeof client.businesses>['rmn']['partners']
            >['contracts']['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .rmn.partners(params2)
          .contracts.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['contracts']['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.businesses>['rmn']['partners']
            >['contracts']['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.businesses>['rmn']['partners']
      >['contracts']['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryKey(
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
              ReturnType<typeof client.businesses>['rmn']['partners']
            >['contracts']['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .businesses(params)
          .rmn.partners(params2)
          .contracts.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBusinessesBusinessIdRmnPartnersPartnerIdInviteKey() {
  return [
    'businesses',
    '/businesses/{business_id}/rmn/partners/{partner_id}/invite',
    'POST',
  ] as const
}

export function usePostBusinessesBusinessIdRmnPartnersPartnerIdInvite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesBusinessIdRmnPartnersPartnerIdInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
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
              ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .rmn.partners(params2)
          .invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessesBusinessIdSystemUsersSystemUserIdKey() {
  return ['businesses', '/businesses/{business_id}/system_users/{system_user_id}', 'PATCH'] as const
}

export function usePatchBusinessesBusinessIdSystemUsersSystemUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['system_users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesBusinessIdSystemUsersSystemUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']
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
              ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .system_users(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsKey(options?: Parameters<typeof client.catalogs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs', keyArgs] as const
}

export function useGetCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalogs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsKey() {
  return ['catalogs', '/catalogs', 'POST'] as const
}

export function usePostCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.post>[0]
      options?: Parameters<typeof client.catalogs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.post>[0]
        options?: Parameters<typeof client.catalogs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.post>[0]
            options?: Parameters<typeof client.catalogs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsAvailableFilterValuesKey(
  options: Parameters<typeof client.catalogs.available_filter_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/available_filter_values', keyArgs] as const
}

export function useGetCatalogsAvailableFilterValues<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.catalogs.available_filter_values.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsAvailableFilterValuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.available_filter_values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsAvailableFilterValues<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.catalogs.available_filter_values.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsAvailableFilterValuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.available_filter_values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCatalogsFeedsKey(options?: Parameters<typeof client.catalogs.feeds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/feeds', keyArgs] as const
}

export function useGetCatalogsFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.feeds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalogs.feeds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsFeedsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.feeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.feeds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalogs.feeds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsFeedsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.feeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsFeedsKey() {
  return ['catalogs', '/catalogs/feeds', 'POST'] as const
}

export function usePostCatalogsFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.feeds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.feeds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.feeds.post>[0]
      options?: Parameters<typeof client.catalogs.feeds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsFeedsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.catalogs.feeds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.feeds.post>[0]
        options?: Parameters<typeof client.catalogs.feeds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.feeds.post>[0]
            options?: Parameters<typeof client.catalogs.feeds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.feeds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsFeedsFeedIdKey(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/feeds/{feed_id}', params, keyArgs] as const
}

export function useGetCatalogsFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.feeds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsFeedsFeedIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.feeds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.feeds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsFeedsFeedIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.feeds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCatalogsFeedsFeedIdKey() {
  return ['catalogs', '/catalogs/feeds/{feed_id}', 'DELETE'] as const
}

export function useDeleteCatalogsFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCatalogsFeedsFeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.feeds(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCatalogsFeedsFeedIdKey() {
  return ['catalogs', '/catalogs/feeds/{feed_id}', 'PATCH'] as const
}

export function usePatchCatalogsFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCatalogsFeedsFeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.feeds(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCatalogsFeedsFeedIdIngestKey() {
  return ['catalogs', '/catalogs/feeds/{feed_id}/ingest', 'POST'] as const
}

export function usePostCatalogsFeedsFeedIdIngest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsFeedsFeedIdIngestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs
          .feeds(params)
          .ingest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsFeedsFeedIdProcessingResultsKey(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/feeds/{feed_id}/processing_results', params, keyArgs] as const
}

export function useGetCatalogsFeedsFeedIdProcessingResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsFeedsFeedIdProcessingResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs
          .feeds(params)
          .processing_results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsFeedsFeedIdProcessingResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsFeedsFeedIdProcessingResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs
          .feeds(params)
          .processing_results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsItemsKey() {
  return ['catalogs', '/catalogs/items', 'POST'] as const
}

export function usePostCatalogsItems<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.items.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.items.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.items.post>[0]
      options?: Parameters<typeof client.catalogs.items.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.catalogs.items.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.items.post>[0]
        options?: Parameters<typeof client.catalogs.items.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.items.post>[0]
            options?: Parameters<typeof client.catalogs.items.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCatalogsItemsBatchKey() {
  return ['catalogs', '/catalogs/items/batch', 'POST'] as const
}

export function usePostCatalogsItemsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.items.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.items.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.items.batch.post>[0]
      options?: Parameters<typeof client.catalogs.items.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsItemsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.items.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.items.batch.post>[0]
        options?: Parameters<typeof client.catalogs.items.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.items.batch.post>[0]
            options?: Parameters<typeof client.catalogs.items.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.items.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsItemsBatchBatchIdKey(
  params: Parameters<typeof client.catalogs.items.batch>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.items.batch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/items/batch/{batch_id}', params, keyArgs] as const
}

export function useGetCatalogsItemsBatchBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.items.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.items.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsItemsBatchBatchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.items.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsItemsBatchBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.items.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.items.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsItemsBatchBatchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.items.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCatalogsProcessingResultsProcessingResultIdItemIssuesKey(
  params: Parameters<typeof client.catalogs.processing_results>[0],
  options?: Parameters<
    ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/processing_results/{processing_result_id}/item_issues',
    params,
    keyArgs,
  ] as const
}

export function useGetCatalogsProcessingResultsProcessingResultIdItemIssues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.processing_results>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProcessingResultsProcessingResultIdItemIssuesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs
          .processing_results(params)
          .item_issues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsProcessingResultsProcessingResultIdItemIssues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.processing_results>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProcessingResultsProcessingResultIdItemIssuesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs
          .processing_results(params)
          .item_issues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCatalogsProductGroupsKey(
  options?: Parameters<typeof client.catalogs.product_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/product_groups', keyArgs] as const
}

export function useGetCatalogsProductGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.product_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalogs.product_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProductGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.product_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsProductGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.product_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalogs.product_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProductGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.product_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsProductGroupsKey() {
  return ['catalogs', '/catalogs/product_groups', 'POST'] as const
}

export function usePostCatalogsProductGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.product_groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.product_groups.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.product_groups.post>[0]
      options?: Parameters<typeof client.catalogs.product_groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsProductGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.product_groups.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.product_groups.post>[0]
        options?: Parameters<typeof client.catalogs.product_groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.product_groups.post>[0]
            options?: Parameters<typeof client.catalogs.product_groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.product_groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCatalogsProductGroupsMultipleKey() {
  return ['catalogs', '/catalogs/product_groups/multiple', 'POST'] as const
}

export function usePostCatalogsProductGroupsMultiple<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.product_groups.multiple.post>[0]
      options?: Parameters<typeof client.catalogs.product_groups.multiple.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsProductGroupsMultipleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.product_groups.multiple.post>[0]
        options?: Parameters<typeof client.catalogs.product_groups.multiple.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.product_groups.multiple.post>[0]
            options?: Parameters<typeof client.catalogs.product_groups.multiple.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.product_groups.multiple.post(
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

export function getDeleteCatalogsProductGroupsMultipleKey() {
  return ['catalogs', '/catalogs/product_groups/multiple', 'DELETE'] as const
}

export function useDeleteCatalogsProductGroupsMultiple<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.catalogs.product_groups.multiple.delete>[0]
      options: Parameters<typeof client.catalogs.product_groups.multiple.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCatalogsProductGroupsMultipleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.catalogs.product_groups.multiple.delete>[0]
        options: Parameters<typeof client.catalogs.product_groups.multiple.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.catalogs.product_groups.multiple.delete>[0]
            options: Parameters<typeof client.catalogs.product_groups.multiple.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.product_groups.multiple.delete(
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

export function getGetCatalogsProductGroupsProductGroupIdKey(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/product_groups/{product_group_id}', params, keyArgs] as const
}

export function useGetCatalogsProductGroupsProductGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProductGroupsProductGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.product_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsProductGroupsProductGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProductGroupsProductGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.product_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCatalogsProductGroupsProductGroupIdKey() {
  return ['catalogs', '/catalogs/product_groups/{product_group_id}', 'DELETE'] as const
}

export function useDeleteCatalogsProductGroupsProductGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCatalogsProductGroupsProductGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs
          .product_groups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCatalogsProductGroupsProductGroupIdKey() {
  return ['catalogs', '/catalogs/product_groups/{product_group_id}', 'PATCH'] as const
}

export function usePatchCatalogsProductGroupsProductGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCatalogsProductGroupsProductGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs
          .product_groups(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsProductGroupsProductGroupIdProductCountsKey(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: Parameters<
    ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/product_groups/{product_group_id}/product_counts',
    params,
    keyArgs,
  ] as const
}

export function useGetCatalogsProductGroupsProductGroupIdProductCounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProductGroupsProductGroupIdProductCountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs
          .product_groups(params)
          .product_counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsProductGroupsProductGroupIdProductCounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProductGroupsProductGroupIdProductCountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs
          .product_groups(params)
          .product_counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCatalogsProductGroupsProductGroupIdProductsKey(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/product_groups/{product_group_id}/products',
    params,
    keyArgs,
  ] as const
}

export function useGetCatalogsProductGroupsProductGroupIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProductGroupsProductGroupIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs
          .product_groups(params)
          .products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsProductGroupsProductGroupIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsProductGroupsProductGroupIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs
          .product_groups(params)
          .products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsProductsGetByProductGroupFiltersKey() {
  return ['catalogs', '/catalogs/products/get_by_product_group_filters', 'POST'] as const
}

export function usePostCatalogsProductsGetByProductGroupFilters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.products.get_by_product_group_filters.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.products.get_by_product_group_filters.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[0]
      options?: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsProductsGetByProductGroupFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.products.get_by_product_group_filters.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[0]
        options?: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[0]
            options?: Parameters<
              typeof client.catalogs.products.get_by_product_group_filters.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.products.get_by_product_group_filters.post(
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

export function getGetCatalogsReportsKey(
  options: Parameters<typeof client.catalogs.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/reports', keyArgs] as const
}

export function useGetCatalogsReports<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.catalogs.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsReports<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.catalogs.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsReportsKey() {
  return ['catalogs', '/catalogs/reports', 'POST'] as const
}

export function usePostCatalogsReports<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.reports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.reports.post>[0]
      options?: Parameters<typeof client.catalogs.reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.catalogs.reports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.reports.post>[0]
        options?: Parameters<typeof client.catalogs.reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.reports.post>[0]
            options?: Parameters<typeof client.catalogs.reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsReportsStatsKey(
  options: Parameters<typeof client.catalogs.reports.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/reports/stats', keyArgs] as const
}

export function useGetCatalogsReportsStats<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.catalogs.reports.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsReportsStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.reports.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsReportsStats<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.catalogs.reports.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsReportsStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.reports.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCatalogsSupplementalFeedsKey(
  options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/supplemental_feeds', keyArgs] as const
}

export function useGetCatalogsSupplementalFeeds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsSupplementalFeedsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.supplemental_feeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsSupplementalFeeds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsSupplementalFeedsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.supplemental_feeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsSupplementalFeedsKey() {
  return ['catalogs', '/catalogs/supplemental_feeds', 'POST'] as const
}

export function usePostCatalogsSupplementalFeeds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.catalogs.supplemental_feeds.post>[0]
      options?: Parameters<typeof client.catalogs.supplemental_feeds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsSupplementalFeedsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.catalogs.supplemental_feeds.post>[0]
        options?: Parameters<typeof client.catalogs.supplemental_feeds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.catalogs.supplemental_feeds.post>[0]
            options?: Parameters<typeof client.catalogs.supplemental_feeds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs.supplemental_feeds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsSupplementalFeedsFeedIdKey(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/supplemental_feeds/{feed_id}', params, keyArgs] as const
}

export function useGetCatalogsSupplementalFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsSupplementalFeedsFeedIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.supplemental_feeds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsSupplementalFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsSupplementalFeedsFeedIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs.supplemental_feeds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCatalogsSupplementalFeedsFeedIdKey() {
  return ['catalogs', '/catalogs/supplemental_feeds/{feed_id}', 'DELETE'] as const
}

export function useDeleteCatalogsSupplementalFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCatalogsSupplementalFeedsFeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs
          .supplemental_feeds(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCatalogsSupplementalFeedsFeedIdKey() {
  return ['catalogs', '/catalogs/supplemental_feeds/{feed_id}', 'PATCH'] as const
}

export function usePatchCatalogsSupplementalFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCatalogsSupplementalFeedsFeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs
          .supplemental_feeds(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCatalogsCatalogIdKey() {
  return ['catalogs', '/catalogs/{catalog_id}', 'PATCH'] as const
}

export function usePatchCatalogsCatalogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCatalogsCatalogIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.catalogs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.catalogs(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCatalogsCatalogIdAutoLocalizationConfigsKey() {
  return ['catalogs', '/catalogs/{catalog_id}/auto_localization_configs', 'POST'] as const
}

export function usePostCatalogsCatalogIdAutoLocalizationConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.catalogs>['auto_localization_configs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsCatalogIdAutoLocalizationConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.catalogs>['auto_localization_configs']['post']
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
              ReturnType<typeof client.catalogs>['auto_localization_configs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.catalogs>['auto_localization_configs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .auto_localization_configs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdKey(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdKey(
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
            ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          .auto_localization_configs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdKey(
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
            ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          .auto_localization_configs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdKey() {
  return [
    'catalogs',
    '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}',
    'PUT',
  ] as const
}

export function usePutCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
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
              ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .auto_localization_configs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsKey(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.catalogs>['auto_localization_configs']
    >['translations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}/translations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.catalogs>['auto_localization_configs']
        >['translations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.catalogs>['auto_localization_configs']
            >['translations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.catalogs>['auto_localization_configs']
      >['translations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsKey(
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
              ReturnType<typeof client.catalogs>['auto_localization_configs']
            >['translations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          .auto_localization_configs(params2)
          .translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.catalogs>['auto_localization_configs']
        >['translations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.catalogs>['auto_localization_configs']
            >['translations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.catalogs>['auto_localization_configs']
      >['translations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsKey(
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
              ReturnType<typeof client.catalogs>['auto_localization_configs']
            >['translations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          .auto_localization_configs(params2)
          .translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReviewKey() {
  return [
    'catalogs',
    '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}/translations/review',
    'POST',
  ] as const
}

export function usePostCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReview<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.catalogs>['auto_localization_configs']
        >['translations']['review']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.catalogs>['auto_localization_configs']
            >['translations']['review']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.catalogs>['auto_localization_configs']
          >['translations']['review']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.catalogs>['auto_localization_configs']
          >['translations']['review']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.catalogs>['auto_localization_configs']
            >['translations']['review']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.catalogs>['auto_localization_configs']
          >['translations']['review']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.catalogs>['auto_localization_configs']
          >['translations']['review']['post']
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
                ReturnType<typeof client.catalogs>['auto_localization_configs']
              >['translations']['review']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.catalogs>['auto_localization_configs']
              >['translations']['review']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .auto_localization_configs(params2)
          .translations.review.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsCatalogIdCountryLocaleMappingKey(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/{catalog_id}/country_locale_mapping', params, keyArgs] as const
}

export function useGetCatalogsCatalogIdCountryLocaleMapping<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdCountryLocaleMappingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          .country_locale_mapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogIdCountryLocaleMapping<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdCountryLocaleMappingKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          .country_locale_mapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCatalogsCatalogIdCountryLocaleMappingKey() {
  return ['catalogs', '/catalogs/{catalog_id}/country_locale_mapping', 'PUT'] as const
}

export function usePutCatalogsCatalogIdCountryLocaleMapping<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCatalogsCatalogIdCountryLocaleMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.catalogs>['country_locale_mapping']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .country_locale_mapping.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCatalogsCatalogIdCountryLocaleMappingKey() {
  return ['catalogs', '/catalogs/{catalog_id}/country_locale_mapping', 'DELETE'] as const
}

export function useDeleteCatalogsCatalogIdCountryLocaleMapping<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCatalogsCatalogIdCountryLocaleMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']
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
              ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .country_locale_mapping.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCatalogsCatalogIdLocalInventoryItemsBatchKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_inventory_items/batch', 'POST'] as const
}

export function usePostCatalogsCatalogIdLocalInventoryItemsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsCatalogIdLocalInventoryItemsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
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
              ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .local_inventory_items.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCatalogsCatalogIdLocalInventoryItemsQueryKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_inventory_items/query', 'POST'] as const
}

export function usePostCatalogsCatalogIdLocalInventoryItemsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsCatalogIdLocalInventoryItemsQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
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
              ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .local_inventory_items.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsCatalogIdLocalStoresKey(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/{catalog_id}/local_stores', params, keyArgs] as const
}

export function useGetCatalogsCatalogIdLocalStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdLocalStoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs(params).local_stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogIdLocalStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdLocalStoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalogs(params).local_stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCatalogsCatalogIdLocalStoresKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_stores', 'POST'] as const
}

export function usePostCatalogsCatalogIdLocalStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCatalogsCatalogIdLocalStoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .local_stores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCatalogsCatalogIdLocalStoresKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_stores', 'DELETE'] as const
}

export function useDeleteCatalogsCatalogIdLocalStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[0]
        options: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCatalogsCatalogIdLocalStoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[0]
        options: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[0]
            options: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .local_stores.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCatalogsCatalogIdLocalStoresKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_stores', 'PATCH'] as const
}

export function usePatchCatalogsCatalogIdLocalStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCatalogsCatalogIdLocalStoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .catalogs(params)
          .local_stores.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCatalogsCatalogIdSupplementalItemsBatchBatchIdKey(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/{catalog_id}/supplemental_items/batch/{batch_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCatalogsCatalogIdSupplementalItemsBatchBatchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdSupplementalItemsBatchBatchIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          .supplemental_items.batch(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogsCatalogIdSupplementalItemsBatchBatchId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogsCatalogIdSupplementalItemsBatchBatchIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .catalogs(params)
          .supplemental_items.batch(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCollaborativeCatalogsKey() {
  return ['collaborative_catalogs', '/collaborative_catalogs', 'POST'] as const
}

export function usePostCollaborativeCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborative_catalogs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.collaborative_catalogs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.collaborative_catalogs.post>[0]
      options?: Parameters<typeof client.collaborative_catalogs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollaborativeCatalogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.collaborative_catalogs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.collaborative_catalogs.post>[0]
        options?: Parameters<typeof client.collaborative_catalogs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.collaborative_catalogs.post>[0]
            options?: Parameters<typeof client.collaborative_catalogs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.collaborative_catalogs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsKey(options?: Parameters<typeof client.integrations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations', keyArgs] as const
}

export function useGetIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIntegrationsCommerceKey() {
  return ['integrations', '/integrations/commerce', 'POST'] as const
}

export function usePostIntegrationsCommerce<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.commerce.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.commerce.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.commerce.post>[0]
      options?: Parameters<typeof client.integrations.commerce.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsCommerceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.commerce.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.commerce.post>[0]
        options?: Parameters<typeof client.integrations.commerce.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.commerce.post>[0]
            options?: Parameters<typeof client.integrations.commerce.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.commerce.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsCommerceExternalBusinessIdKey(
  params: Parameters<typeof client.integrations.commerce>[0],
) {
  return ['integrations', '/integrations/commerce/{external_business_id}', params] as const
}

export function useGetIntegrationsCommerceExternalBusinessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.commerce>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations.commerce>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsCommerceExternalBusinessIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.commerce(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsCommerceExternalBusinessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.commerce>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations.commerce>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsCommerceExternalBusinessIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.commerce(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIntegrationsCommerceExternalBusinessIdKey() {
  return ['integrations', '/integrations/commerce/{external_business_id}', 'DELETE'] as const
}

export function useDeleteIntegrationsCommerceExternalBusinessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.commerce>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIntegrationsCommerceExternalBusinessIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations
          .commerce(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIntegrationsCommerceExternalBusinessIdKey() {
  return ['integrations', '/integrations/commerce/{external_business_id}', 'PATCH'] as const
}

export function usePatchIntegrationsCommerceExternalBusinessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.commerce>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIntegrationsCommerceExternalBusinessIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations
          .commerce(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntegrationsLogsKey() {
  return ['integrations', '/integrations/logs', 'POST'] as const
}

export function usePostIntegrationsLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.logs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.logs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.logs.post>[0]
      options?: Parameters<typeof client.integrations.logs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.integrations.logs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.logs.post>[0]
        options?: Parameters<typeof client.integrations.logs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.logs.post>[0]
            options?: Parameters<typeof client.integrations.logs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsIdKey(params: Parameters<typeof client.integrations>[0]) {
  return ['integrations', '/integrations/{id}', params] as const
}

export function useGetIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMediaKey(options?: Parameters<typeof client.media.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media', '/media', keyArgs] as const
}

export function useGetMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.media.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMediaKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.media.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMediaKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMediaKey() {
  return ['media', '/media', 'POST'] as const
}

export function usePostMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.media.post>[0]
      options?: Parameters<typeof client.media.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.media.post>[0]
        options?: Parameters<typeof client.media.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.media.post>[0]
            options?: Parameters<typeof client.media.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.media.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaMediaIdKey(params: Parameters<typeof client.media>[0]) {
  return ['media', '/media/{media_id}', params] as const
}

export function useGetMediaMediaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMediaMediaIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaMediaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMediaMediaIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMediaLibraryBusinessesBusinessIdAssetsKey(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'media_library',
    '/media_library/businesses/{business_id}/assets',
    params,
    keyArgs,
  ] as const
}

export function useGetMediaLibraryBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaLibraryBusinessesBusinessIdAssetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media_library
          .businesses(params)
          .assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaLibraryBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaLibraryBusinessesBusinessIdAssetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media_library
          .businesses(params)
          .assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMediaLibraryBusinessesBusinessIdAssetsKey() {
  return ['media_library', '/media_library/businesses/{business_id}/assets', 'POST'] as const
}

export function usePostMediaLibraryBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.media_library.businesses>['assets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaLibraryBusinessesBusinessIdAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.media_library.businesses>['assets']['post']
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
              ReturnType<typeof client.media_library.businesses>['assets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.media_library.businesses>['assets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.media_library
          .businesses(params)
          .assets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMediaLibraryBusinessesBusinessIdAssetsKey() {
  return ['media_library', '/media_library/businesses/{business_id}/assets', 'DELETE'] as const
}

export function useDeleteMediaLibraryBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.media_library.businesses>['assets']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMediaLibraryBusinessesBusinessIdAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.media_library.businesses>['assets']['delete']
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
              ReturnType<typeof client.media_library.businesses>['assets']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.media_library.businesses>['assets']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.media_library
          .businesses(params)
          .assets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMediaLibraryBusinessesBusinessIdAssetsKey() {
  return ['media_library', '/media_library/businesses/{business_id}/assets', 'PATCH'] as const
}

export function usePatchMediaLibraryBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.media_library.businesses>['assets']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMediaLibraryBusinessesBusinessIdAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.media_library.businesses>['assets']['patch']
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
              ReturnType<typeof client.media_library.businesses>['assets']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.media_library.businesses>['assets']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.media_library
          .businesses(params)
          .assets.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaLibraryBusinessesBusinessIdAssetsAssetIdKey(
  params: Parameters<typeof client.media_library.businesses>[0],
  params2: Parameters<ReturnType<typeof client.media_library.businesses>['assets']>[0],
) {
  return [
    'media_library',
    '/media_library/businesses/{business_id}/assets/{asset_id}',
    params,
    params2,
  ] as const
}

export function useGetMediaLibraryBusinessesBusinessIdAssetsAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  params2: Parameters<ReturnType<typeof client.media_library.businesses>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaLibraryBusinessesBusinessIdAssetsAssetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media_library
          .businesses(params)
          .assets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaLibraryBusinessesBusinessIdAssetsAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  params2: Parameters<ReturnType<typeof client.media_library.businesses>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaLibraryBusinessesBusinessIdAssetsAssetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.media_library
          .businesses(params)
          .assets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantMerchantIdStatusKey(params: Parameters<typeof client.merchant>[0]) {
  return ['merchant', '/merchant/{merchant_id}/status', params] as const
}

export function useGetMerchantMerchantIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchant>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantMerchantIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchant(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantMerchantIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchant>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantMerchantIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchant(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationsKey() {
  return ['notifications', '/notifications', 'POST'] as const
}

export function usePostNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notifications.post>[0]
      options?: Parameters<typeof client.notifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notifications.post>[0]
        options?: Parameters<typeof client.notifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notifications.post>[0]
            options?: Parameters<typeof client.notifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthConversionTokenKey() {
  return ['oauth', '/oauth/conversion_token', 'POST'] as const
}

export function usePostOauthConversionToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.conversion_token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.oauth.conversion_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.oauth.conversion_token.post>[0]
      options?: Parameters<typeof client.oauth.conversion_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthConversionTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.oauth.conversion_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.oauth.conversion_token.post>[0]
        options?: Parameters<typeof client.oauth.conversion_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.oauth.conversion_token.post>[0]
            options?: Parameters<typeof client.oauth.conversion_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.conversion_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthTokenKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.token.post>[0]
        options?: Parameters<typeof client.oauth.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthTokenRevokeKey() {
  return ['oauth', '/oauth/token/revoke', 'POST'] as const
}

export function usePostOauthTokenRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.token.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.token.revoke.post>[0]
      options?: Parameters<typeof client.oauth.token.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthTokenRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.token.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.token.revoke.post>[0]
        options?: Parameters<typeof client.oauth.token.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.token.revoke.post>[0]
            options?: Parameters<typeof client.oauth.token.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.token.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOverlayAssignmentRulesKey() {
  return ['overlay_assignment_rules', '/overlay_assignment_rules'] as const
}

export function useGetOverlayAssignmentRules<
  TError = Exclude<Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.overlay_assignment_rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverlayAssignmentRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.overlay_assignment_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOverlayAssignmentRules<
  TError = Exclude<Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.overlay_assignment_rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverlayAssignmentRulesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.overlay_assignment_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOverlayAssignmentRulesKey() {
  return ['overlay_assignment_rules', '/overlay_assignment_rules', 'POST'] as const
}

export function usePostOverlayAssignmentRules<
  TError = Exclude<Awaited<ReturnType<typeof client.overlay_assignment_rules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.overlay_assignment_rules.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.overlay_assignment_rules.post>[0]
      options?: Parameters<typeof client.overlay_assignment_rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOverlayAssignmentRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.overlay_assignment_rules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.overlay_assignment_rules.post>[0]
        options?: Parameters<typeof client.overlay_assignment_rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.overlay_assignment_rules.post>[0]
            options?: Parameters<typeof client.overlay_assignment_rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.overlay_assignment_rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOverlayAssignmentRulesIdKey(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
) {
  return ['overlay_assignment_rules', '/overlay_assignment_rules/{id}', params] as const
}

export function useGetOverlayAssignmentRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverlayAssignmentRulesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.overlay_assignment_rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOverlayAssignmentRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverlayAssignmentRulesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.overlay_assignment_rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOverlayAssignmentRulesIdKey() {
  return ['overlay_assignment_rules', '/overlay_assignment_rules/{id}', 'DELETE'] as const
}

export function useDeleteOverlayAssignmentRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOverlayAssignmentRulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .overlay_assignment_rules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOverlayAssignmentRulesIdKey() {
  return ['overlay_assignment_rules', '/overlay_assignment_rules/{id}', 'PATCH'] as const
}

export function usePatchOverlayAssignmentRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOverlayAssignmentRulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .overlay_assignment_rules(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOverlaysKey(options?: Parameters<typeof client.overlays.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['overlays', '/overlays', keyArgs] as const
}

export function useGetOverlays<
  TError = Exclude<Awaited<ReturnType<typeof client.overlays.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.overlays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverlaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.overlays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOverlays<
  TError = Exclude<Awaited<ReturnType<typeof client.overlays.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.overlays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOverlaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.overlays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOverlaysKey() {
  return ['overlays', '/overlays', 'POST'] as const
}

export function usePostOverlays<
  TError = Exclude<Awaited<ReturnType<typeof client.overlays.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.overlays.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.overlays.post>[0]
      options?: Parameters<typeof client.overlays.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOverlaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.overlays.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.overlays.post>[0]
        options?: Parameters<typeof client.overlays.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.overlays.post>[0]
            options?: Parameters<typeof client.overlays.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.overlays.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOverlaysIdKey(params: Parameters<typeof client.overlays>[0]) {
  return ['overlays', '/overlays/{id}', params] as const
}

export function useGetOverlaysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.overlays>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.overlays>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOverlaysIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.overlays(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOverlaysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.overlays>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.overlays>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOverlaysIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.overlays(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOverlaysIdKey() {
  return ['overlays', '/overlays/{id}', 'DELETE'] as const
}

export function useDeleteOverlaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlays>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.overlays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlays>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.overlays>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.overlays>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOverlaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlays>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.overlays>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.overlays>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.overlays>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.overlays>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.overlays(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOverlaysIdKey() {
  return ['overlays', '/overlays/{id}', 'PATCH'] as const
}

export function usePatchOverlaysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.overlays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlays>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.overlays>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.overlays>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOverlaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.overlays>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.overlays>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.overlays>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.overlays>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.overlays>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.overlays(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPinsKey(options?: Parameters<typeof client.pins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins', keyArgs] as const
}

export function useGetPins<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPinsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPins<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPinsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPinsKey() {
  return ['pins', '/pins', 'POST'] as const
}

export function usePostPins<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pins.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pins.post>[0]
      options?: Parameters<typeof client.pins.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pins.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pins.post>[0]
        options?: Parameters<typeof client.pins.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pins.post>[0]
            options?: Parameters<typeof client.pins.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pins.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPinsAnalyticsKey(options: Parameters<typeof client.pins.analytics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/analytics', keyArgs] as const
}

export function useGetPinsAnalytics<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.analytics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pins.analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPinsAnalytics<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.analytics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pins.analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPinsPinIdKey(
  params: Parameters<typeof client.pins>[0],
  options?: Parameters<ReturnType<typeof client.pins>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/{pin_id}', params, keyArgs] as const
}

export function useGetPinsPinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsPinIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPinsPinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsPinIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePinsPinIdKey() {
  return ['pins', '/pins/{pin_id}', 'DELETE'] as const
}

export function useDeletePinsPinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.pins>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.pins>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePinsPinIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.pins>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.pins>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.pins>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.pins>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pins(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPinsPinIdKey() {
  return ['pins', '/pins/{pin_id}', 'PATCH'] as const
}

export function usePatchPinsPinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pins>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.pins>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPinsPinIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pins>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.pins>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.pins>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.pins>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pins(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPinsPinIdAnalyticsKey(
  params: Parameters<typeof client.pins>[0],
  options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/{pin_id}/analytics', params, keyArgs] as const
}

export function useGetPinsPinIdAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsPinIdAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins(params).analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPinsPinIdAnalytics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsPinIdAnalyticsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins(params).analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPinsPinIdProductTagsKey(
  params: Parameters<typeof client.pins>[0],
  options?: Parameters<ReturnType<typeof client.pins>['product_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/{pin_id}/product_tags', params, keyArgs] as const
}

export function useGetPinsPinIdProductTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pins>['product_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsPinIdProductTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins(params).product_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPinsPinIdProductTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pins>['product_tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsPinIdProductTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pins(params).product_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPinsPinIdProductTagsKey() {
  return ['pins', '/pins/{pin_id}/product_tags', 'POST'] as const
}

export function usePostPinsPinIdProductTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsPinIdProductTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pins(params).product_tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPinsPinIdProductTagsBulkDeleteKey() {
  return ['pins', '/pins/{pin_id}/product_tags/bulk-delete', 'POST'] as const
}

export function usePostPinsPinIdProductTagsBulkDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsPinIdProductTagsBulkDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']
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
              ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .pins(params)
          .product_tags['bulk-delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPinsPinIdSaveKey() {
  return ['pins', '/pins/{pin_id}/save', 'POST'] as const
}

export function usePostPinsPinIdSave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['save']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['save']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pins>['save']['post']>[0]
        options?: Parameters<ReturnType<typeof client.pins>['save']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsPinIdSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pins>['save']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.pins>['save']['post']>[0]
        options?: Parameters<ReturnType<typeof client.pins>['save']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.pins>['save']['post']>[0]
            options?: Parameters<ReturnType<typeof client.pins>['save']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pins(params).save.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResourcesAdAccountCountriesKey() {
  return ['resources', '/resources/ad_account_countries'] as const
}

export function useGetResourcesAdAccountCountries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.ad_account_countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesAdAccountCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.ad_account_countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesAdAccountCountries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.ad_account_countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesAdAccountCountriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.ad_account_countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesDeliveryMetricsKey(
  options?: Parameters<typeof client.resources.delivery_metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/delivery_metrics', keyArgs] as const
}

export function useGetResourcesDeliveryMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.delivery_metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesDeliveryMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.delivery_metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesDeliveryMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.delivery_metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesDeliveryMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.delivery_metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesLeadFormQuestionsKey() {
  return ['resources', '/resources/lead_form_questions'] as const
}

export function useGetResourcesLeadFormQuestions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.lead_form_questions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesLeadFormQuestionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.lead_form_questions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesLeadFormQuestions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.resources.lead_form_questions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesLeadFormQuestionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.lead_form_questions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesMetricsReadyStateKey(
  options: Parameters<typeof client.resources.metrics_ready_state.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/metrics_ready_state', keyArgs] as const
}

export function useGetResourcesMetricsReadyState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.resources.metrics_ready_state.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesMetricsReadyStateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.metrics_ready_state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesMetricsReadyState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.resources.metrics_ready_state.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesMetricsReadyStateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.metrics_ready_state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesTargetingInterestsInterestIdKey(
  params: Parameters<typeof client.resources.targeting.interests>[0],
) {
  return ['resources', '/resources/targeting/interests/{interest_id}', params] as const
}

export function useGetResourcesTargetingInterestsInterestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting.interests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources.targeting.interests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesTargetingInterestsInterestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.targeting
          .interests(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesTargetingInterestsInterestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting.interests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources.targeting.interests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesTargetingInterestsInterestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.targeting
          .interests(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResourcesTargetingTargetingTypeKey(
  params: Parameters<typeof client.resources.targeting>[0],
  options?: Parameters<ReturnType<typeof client.resources.targeting>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/targeting/{targeting_type}', params, keyArgs] as const
}

export function useGetResourcesTargetingTargetingType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources.targeting>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesTargetingTargetingTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.targeting(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcesTargetingTargetingType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.resources.targeting>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcesTargetingTargetingTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.resources.targeting(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchBoardsKey(options?: Parameters<typeof client.search.boards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/boards', keyArgs] as const
}

export function useGetSearchBoards<
  TError = Exclude<Awaited<ReturnType<typeof client.search.boards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.search.boards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchBoardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchBoards<
  TError = Exclude<Awaited<ReturnType<typeof client.search.boards.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.search.boards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchBoardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchPartnerPinsKey(
  options: Parameters<typeof client.search.partner.pins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/partner/pins', keyArgs] as const
}

export function useGetSearchPartnerPins<
  TError = Exclude<Awaited<ReturnType<typeof client.search.partner.pins.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.partner.pins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.partner.pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchPartnerPinsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.search.partner.pins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.partner.pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchPartnerPins<
  TError = Exclude<Awaited<ReturnType<typeof client.search.partner.pins.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.partner.pins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.partner.pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchPartnerPinsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.search.partner.pins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.partner.pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchPinsKey(options: Parameters<typeof client.search.pins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/pins', keyArgs] as const
}

export function useGetSearchPins<
  TError = Exclude<Awaited<ReturnType<typeof client.search.pins.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchPinsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchPins<
  TError = Exclude<Awaited<ReturnType<typeof client.search.pins.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.search.pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchPinsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTermsRelatedKey(options: Parameters<typeof client.terms.related.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms', '/terms/related', keyArgs] as const
}

export function useGetTermsRelated<
  TError = Exclude<Awaited<ReturnType<typeof client.terms.related.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.terms.related.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsRelatedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms.related.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTermsRelated<
  TError = Exclude<Awaited<ReturnType<typeof client.terms.related.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.terms.related.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsRelatedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms.related.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTermsSuggestedKey(options: Parameters<typeof client.terms.suggested.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms', '/terms/suggested', keyArgs] as const
}

export function useGetTermsSuggested<
  TError = Exclude<Awaited<ReturnType<typeof client.terms.suggested.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.terms.suggested.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsSuggestedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms.suggested.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTermsSuggested<
  TError = Exclude<Awaited<ReturnType<typeof client.terms.suggested.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.terms.suggested.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTermsSuggestedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terms.suggested.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrendsEditorialArticlesKey(
  options: Parameters<typeof client.trends.editorial_articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/editorial_articles', keyArgs] as const
}

export function useGetTrendsEditorialArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.trends.editorial_articles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.trends.editorial_articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsEditorialArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.editorial_articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrendsEditorialArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.trends.editorial_articles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.trends.editorial_articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsEditorialArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.editorial_articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrendsKeywordsRegionTopTrendTypeKey(
  params: Parameters<typeof client.trends.keywords>[0],
  params2: Parameters<ReturnType<typeof client.trends.keywords>['top']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/keywords/{region}/top/{trend_type}', params, params2, keyArgs] as const
}

export function useGetTrendsKeywordsRegionTopTrendType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.trends.keywords>[0],
  params2: Parameters<ReturnType<typeof client.trends.keywords>['top']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsKeywordsRegionTopTrendTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.keywords(params).top(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrendsKeywordsRegionTopTrendType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.trends.keywords>[0],
  params2: Parameters<ReturnType<typeof client.trends.keywords>['top']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsKeywordsRegionTopTrendTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.keywords(params).top(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrendsProductCategoriesDetailsKey(
  options: Parameters<typeof client.trends.product_categories.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/product_categories/details', keyArgs] as const
}

export function useGetTrendsProductCategoriesDetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.details.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.trends.product_categories.details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsProductCategoriesDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.product_categories.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrendsProductCategoriesDetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.details.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.trends.product_categories.details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsProductCategoriesDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.product_categories.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrendsProductCategoriesTrendingKey(
  options: Parameters<typeof client.trends.product_categories.trending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/product_categories/trending', keyArgs] as const
}

export function useGetTrendsProductCategoriesTrending<
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.trends.product_categories.trending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsProductCategoriesTrendingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.product_categories.trending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrendsProductCategoriesTrending<
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.trends.product_categories.trending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsProductCategoriesTrendingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.product_categories.trending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrendsTopicsFeaturedKey(
  options: Parameters<typeof client.trends.topics.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/topics/featured', keyArgs] as const
}

export function useGetTrendsTopicsFeatured<
  TError = Exclude<Awaited<ReturnType<typeof client.trends.topics.featured.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.trends.topics.featured.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.trends.topics.featured.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsTopicsFeaturedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.trends.topics.featured.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.topics.featured.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrendsTopicsFeatured<
  TError = Exclude<Awaited<ReturnType<typeof client.trends.topics.featured.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.trends.topics.featured.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.trends.topics.featured.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendsTopicsFeaturedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.trends.topics.featured.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.trends.topics.featured.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserAccountKey(options?: Parameters<typeof client.user_account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account', keyArgs] as const
}

export function useGetUserAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserAccountAnalyticsKey(
  options: Parameters<typeof client.user_account.analytics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/analytics', keyArgs] as const
}

export function useGetUserAccountAnalytics<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.analytics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.analytics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user_account.analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user_account.analytics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccountAnalytics<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.analytics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.analytics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user_account.analytics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountAnalyticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user_account.analytics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.analytics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserAccountAnalyticsTopPinsKey(
  options: Parameters<typeof client.user_account.analytics.top_pins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/analytics/top_pins', keyArgs] as const
}

export function useGetUserAccountAnalyticsTopPins<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user_account.analytics.top_pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountAnalyticsTopPinsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.analytics.top_pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccountAnalyticsTopPins<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user_account.analytics.top_pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountAnalyticsTopPinsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.analytics.top_pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserAccountAnalyticsTopVideoPinsKey(
  options: Parameters<typeof client.user_account.analytics.top_video_pins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/analytics/top_video_pins', keyArgs] as const
}

export function useGetUserAccountAnalyticsTopVideoPins<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user_account.analytics.top_video_pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountAnalyticsTopVideoPinsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.user_account.analytics.top_video_pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccountAnalyticsTopVideoPins<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.user_account.analytics.top_video_pins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountAnalyticsTopVideoPinsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.user_account.analytics.top_video_pins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserAccountBusinessesKey() {
  return ['user_account', '/user_account/businesses'] as const
}

export function useGetUserAccountBusinesses<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.businesses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.businesses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.businesses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountBusinessesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user_account.businesses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.businesses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccountBusinesses<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.businesses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.businesses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.businesses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountBusinessesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user_account.businesses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.businesses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserAccountFollowersKey(
  options?: Parameters<typeof client.user_account.followers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/followers', keyArgs] as const
}

export function useGetUserAccountFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.followers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.followers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.followers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user_account.followers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccountFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.followers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.followers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.followers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user_account.followers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserAccountFollowingKey(
  options?: Parameters<typeof client.user_account.following.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/following', keyArgs] as const
}

export function useGetUserAccountFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.following.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.following.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.following.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountFollowingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user_account.following.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccountFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.following.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.following.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.following.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountFollowingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user_account.following.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserAccountFollowingBoardsKey(
  options?: Parameters<typeof client.user_account.following.boards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/following/boards', keyArgs] as const
}

export function useGetUserAccountFollowingBoards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.following.boards.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.following.boards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountFollowingBoardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.following.boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccountFollowingBoards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.following.boards.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.following.boards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountFollowingBoardsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.following.boards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserAccountFollowingUsernameKey() {
  return ['user_account', '/user_account/following/{username}', 'POST'] as const
}

export function usePostUserAccountFollowingUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_account.following>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_account.following>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_account.following>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user_account.following>['post']>[0]
        options?: Parameters<ReturnType<typeof client.user_account.following>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserAccountFollowingUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_account.following>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user_account.following>['post']>[0]
        options?: Parameters<ReturnType<typeof client.user_account.following>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user_account.following>['post']>[0]
            options?: Parameters<ReturnType<typeof client.user_account.following>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_account
          .following(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserAccountWebsitesKey(
  options?: Parameters<typeof client.user_account.websites.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/websites', keyArgs] as const
}

export function useGetUserAccountWebsites<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.websites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.websites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountWebsitesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user_account.websites.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.websites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccountWebsites<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.websites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.websites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountWebsitesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user_account.websites.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.websites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserAccountWebsitesKey() {
  return ['user_account', '/user_account/websites', 'POST'] as const
}

export function usePostUserAccountWebsites<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_account.websites.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user_account.websites.post>[0]
      options?: Parameters<typeof client.user_account.websites.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserAccountWebsitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user_account.websites.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user_account.websites.post>[0]
        options?: Parameters<typeof client.user_account.websites.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user_account.websites.post>[0]
            options?: Parameters<typeof client.user_account.websites.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_account.websites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserAccountWebsitesKey() {
  return ['user_account', '/user_account/websites', 'DELETE'] as const
}

export function useDeleteUserAccountWebsites<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.websites.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.user_account.websites.delete>[0]
      options: Parameters<typeof client.user_account.websites.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserAccountWebsitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user_account.websites.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.user_account.websites.delete>[0]
        options: Parameters<typeof client.user_account.websites.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.user_account.websites.delete>[0]
            options: Parameters<typeof client.user_account.websites.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_account.websites.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserAccountWebsitesVerificationKey(
  options?: Parameters<typeof client.user_account.websites.verification.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/websites/verification', keyArgs] as const
}

export function useGetUserAccountWebsitesVerification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.websites.verification.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.websites.verification.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountWebsitesVerificationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.websites.verification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserAccountWebsitesVerification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.websites.verification.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_account.websites.verification.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserAccountWebsitesVerificationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_account.websites.verification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUsernameInterestsFollowKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['interests']['follow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/interests/follow', params, keyArgs] as const
}

export function useGetUsersUsernameInterestsFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['interests']['follow']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUsernameInterestsFollowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).interests.follow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUsernameInterestsFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['interests']['follow']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUsernameInterestsFollowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).interests.follow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
