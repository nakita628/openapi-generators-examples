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

export function getAdAccountsQueryKey(options?: Parameters<typeof client.ad_accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts', keyArgs] as const
}

export function getAdAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.ad_accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsQueryKey>
  >({
    queryKey: getAdAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ad_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdAccountsMutationKey() {
  return ['ad_accounts', '/ad_accounts', 'POST'] as const
}

export function getPostAdAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ad_accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ad_accounts.post>[0]
      options?: Parameters<typeof client.ad_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.ad_accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ad_accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ad_accounts.post>[0]
          options?: Parameters<typeof client.ad_accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdAccountsEntityHistoryQueryKey(
  options: Parameters<typeof client.ad_accounts.entity_history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/entity_history', keyArgs] as const
}

export function getAdAccountsEntityHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.ad_accounts.entity_history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsEntityHistoryQueryKey>
  >({
    queryKey: getAdAccountsEntityHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ad_accounts.entity_history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsEntityHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsEntityHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ad_accounts.entity_history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdAccountsEntityHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdAccountsEntityHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsEntityHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ad_accounts.entity_history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdAccountsEntityHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdQueryKey(params: Parameters<typeof client.ad_accounts>[0]) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}', params] as const
}

export function getAdAccountsAdAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAbTestsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ab_tests', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdAbTestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAbTestsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAbTestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ab_tests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAbTests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAbTestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAbTestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAbTests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAbTestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAbTestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdAbTestsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ab_tests', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdAbTestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdAbTestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).ab_tests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdAbTests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdAbTestsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdAbTestsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ab_tests', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdAbTestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdAbTestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).ab_tests.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdAbTests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdAccountsAdAccountIdAbTestsMutationOptions<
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

export function getAdAccountsAdAccountIdAbTestsAbTestIdQueryKey(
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

export function getAdAccountsAdAccountIdAbTestsAbTestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAbTestsAbTestIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAbTestsAbTestIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ab_tests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAbTestsAbTestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAbTestsAbTestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAbTestsAbTestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAbTestsAbTestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAbTestsAbTestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAbTestsAbTestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdGroupsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_groups', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdAdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdGroupsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdAdGroupsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_groups', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdAdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdAdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).ad_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdAdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdAdGroupsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdAdGroupsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_groups', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdAdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdAdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).ad_groups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdAdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdAccountsAdAccountIdAdGroupsMutationOptions<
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

export function getAdAccountsAdAccountIdAdGroupsAnalyticsQueryKey(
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

export function getAdAccountsAdAccountIdAdGroupsAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdGroupsAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdGroupsAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdGroupsAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdAdGroupsAudienceSizingMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_groups/audience_sizing', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdAdGroupsAudienceSizingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdAdGroupsAudienceSizingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups.audience_sizing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdAdGroupsAudienceSizing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['ad_groups']['audience_sizing']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdAdGroupsAudienceSizingMutationOptions<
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

export function getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryKey(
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

export function getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups.targeting_analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdGroupsTargetingAnalytics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdGroupsTargetingAnalytics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryKey(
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

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdGroupsAdGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdGroupsAdGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles',
    'POST',
  ] as const
}

export function getPostAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups(params2)
        .dynamic_titles.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['ad_groups']
              >['dynamic_titles']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['post']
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
    getPostAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesMutationOptions<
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

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryKey(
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

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['csv']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['csv']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups(params2)
        .dynamic_titles.csv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['csv']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['csv']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['csv']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['csv']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryKey(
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

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['status']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.ad_accounts>['ad_groups']
    >['dynamic_titles']['status']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups(params2)
        .dynamic_titles.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['status']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['ad_groups']
      >['dynamic_titles']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['status']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['ad_groups']
      >['dynamic_titles']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryKey(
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

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['uploads']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.ad_accounts>['ad_groups']
    >['dynamic_titles']['uploads']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups(params2)
        .dynamic_titles.uploads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['uploads']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['ad_groups']
      >['dynamic_titles']['uploads']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['dynamic_titles']['uploads']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['ad_groups']
      >['dynamic_titles']['uploads']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryKey(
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

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['publisher_blocklists']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['publisher_blocklists']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups(params2)
        .publisher_blocklists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['publisher_blocklists']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['publisher_blocklists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ad_groups']
        >['publisher_blocklists']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['publisher_blocklists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/publisher_blocklists',
    'PATCH',
  ] as const
}

export function getPatchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ad_groups(params2)
        .publisher_blocklists.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPatchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsMutationOptions<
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

export function getPostAdAccountsAdAccountIdAdPreviewsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ad_previews', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdAdPreviewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdAdPreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).ad_previews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdAdPreviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_previews']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdAdPreviewsMutationOptions<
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

export function getAdAccountsAdAccountIdAdsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdAdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdAdsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdAdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).ads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdAdsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdAccountsAdAccountIdAdsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdAdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).ads.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdAccountsAdAccountIdAdsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdsAnalyticsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads/analytics', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdAdsAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdsAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdsAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ads.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdsAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdsAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdsAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdsAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryKey(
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

export function getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ads.targeting_analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdsTargetingAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdsTargetingAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdsAdIdQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads/{ad_id}', params, params2] as const
}

export function getAdAccountsAdAccountIdAdsAdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdsAdIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdsAdIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ads(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdsAdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsAdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdsAdIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdsAdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsAdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdsAdIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdsCreditDiscountsQueryKey(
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

export function getAdAccountsAdAccountIdAdsCreditDiscountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdsCreditDiscountsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdsCreditDiscountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ads_credit.discounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdsCreditDiscounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsCreditDiscountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdsCreditDiscountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdsCreditDiscounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdsCreditDiscountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdsCreditDiscountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdAdsCreditRedeemMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads_credit/redeem', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdAdsCreditRedeemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdAdsCreditRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).ads_credit.redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdAdsCreditRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdAdsCreditRedeemMutationOptions<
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

export function getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/advertiser_defined_events', params] as const
}

export function getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .advertiser_defined_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdAdvertiserDefinedEventsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/advertiser_defined_events', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdAdvertiserDefinedEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdAdvertiserDefinedEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .advertiser_defined_events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdAdvertiserDefinedEventsMutationOptions<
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

export function getDeleteAdAccountsAdAccountIdAdvertiserDefinedEventsMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/advertiser_defined_events',
    'DELETE',
  ] as const
}

export function getDeleteAdAccountsAdAccountIdAdvertiserDefinedEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdAccountsAdAccountIdAdvertiserDefinedEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .advertiser_defined_events.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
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
  const mutationDefaults = getDeleteAdAccountsAdAccountIdAdvertiserDefinedEventsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdAdvertiserDefinedEventsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/advertiser_defined_events', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdAdvertiserDefinedEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdAdvertiserDefinedEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .advertiser_defined_events.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdAdvertiserDefinedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdAdvertiserDefinedEventsMutationOptions<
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

export function getAdAccountsAdAccountIdAllowedDomainsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/allowed_domains', params] as const
}

export function getAdAccountsAdAccountIdAllowedDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAllowedDomainsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAllowedDomainsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .allowed_domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAllowedDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAllowedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAllowedDomainsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAllowedDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAllowedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAllowedDomainsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAnalyticsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/analytics', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAudienceInsightsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/audience_insights', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdAudienceInsightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAudienceInsightsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAudienceInsightsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .audience_insights.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAudienceInsights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAudienceInsightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAudienceInsightsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAudienceInsights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAudienceInsightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAudienceInsightsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAudiencesQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/audiences', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdAudiencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAudiencesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAudiencesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .audiences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAudiences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAudiencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAudiences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAudiencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdAudiencesMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/audiences', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdAudiencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdAudiencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).audiences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdAudiences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdAudiencesMutationOptions<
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

export function getPatchAdAccountsAdAccountIdAudiencesAdAccountsSharedMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audiences/ad_accounts/shared',
    'PATCH',
  ] as const
}

export function getPatchAdAccountsAdAccountIdAudiencesAdAccountsSharedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdAudiencesAdAccountsSharedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .audiences.ad_accounts.shared.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['audiences']['ad_accounts']['shared']['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdAudiencesAdAccountsSharedMutationOptions<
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

export function getPatchAdAccountsAdAccountIdAudiencesBusinessesSharedMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audiences/businesses/shared',
    'PATCH',
  ] as const
}

export function getPatchAdAccountsAdAccountIdAudiencesBusinessesSharedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdAudiencesBusinessesSharedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .audiences.businesses.shared.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['audiences']['businesses']['shared']['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdAudiencesBusinessesSharedMutationOptions<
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

export function getAdAccountsAdAccountIdAudiencesSharedAccountsQueryKey(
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

export function getAdAccountsAdAccountIdAudiencesSharedAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAudiencesSharedAccountsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAudiencesSharedAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .audiences.shared.accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAudiencesSharedAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAudiencesSharedAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAudiencesSharedAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAudiencesSharedAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAudiencesSharedAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAudiencesSharedAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAudiencesAudienceIdQueryKey(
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

export function getAdAccountsAdAccountIdAudiencesAudienceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdAudiencesAudienceIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdAudiencesAudienceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .audiences(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdAudiencesAudienceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAudiencesAudienceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdAudiencesAudienceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdAudiencesAudienceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdAudiencesAudienceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdAudiencesAudienceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchAdAccountsAdAccountIdAudiencesAudienceIdMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/audiences/{audience_id}', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdAudiencesAudienceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdAudiencesAudienceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .audiences(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdAudiencesAudienceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdAudiencesAudienceIdMutationOptions<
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

export function getPostAdAccountsAdAccountIdBidFloorMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/bid_floor', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdBidFloorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdBidFloorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).bid_floor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdBidFloor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['bid_floor']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdBidFloorMutationOptions<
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

export function getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryKey(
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

export function getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .billing_invoice(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['billing_invoice']
              >['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['billing_invoice']
              >['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdBillingInvoicesQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/billing_invoices', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdBillingInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdBillingInvoicesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdBillingInvoicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .billing_invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdBillingInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdBillingInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdBillingInvoicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdBillingInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdBillingInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdBillingInvoicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdBillingProfilesQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/billing_profiles', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdBillingProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdBillingProfilesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdBillingProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .billing_profiles.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdBillingProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdBillingProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdBillingProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdBillingProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdBillingProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdBillingProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdBulkDownloadMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/bulk/download', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdBulkDownloadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdBulkDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).bulk.download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdBulkDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdBulkDownloadMutationOptions<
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

export function getPostAdAccountsAdAccountIdBulkUpsertMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/bulk/upsert', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdBulkUpsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdBulkUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).bulk.upsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdBulkUpsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['upsert']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdBulkUpsertMutationOptions<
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

export function getAdAccountsAdAccountIdBulkBulkRequestIdQueryKey(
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

export function getAdAccountsAdAccountIdBulkBulkRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['bulk']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdBulkBulkRequestIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdBulkBulkRequestIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .bulk(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdBulkBulkRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['bulk']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdBulkBulkRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdBulkBulkRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdBulkBulkRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['bulk']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdBulkBulkRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdBulkBulkRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdCampaignAdPreviewQueryKey(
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

export function getAdAccountsAdAccountIdCampaignAdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdCampaignAdPreviewQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdCampaignAdPreviewQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .campaign_ad_preview.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdCampaignAdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignAdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdCampaignAdPreviewQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdCampaignAdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignAdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdCampaignAdPreviewQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdCampaignAdPreviewMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaign_ad_preview', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdCampaignAdPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdCampaignAdPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .campaign_ad_preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdCampaignAdPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdCampaignAdPreviewMutationOptions<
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

export function getDeleteAdAccountsAdAccountIdCampaignAdPreviewMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaign_ad_preview', 'DELETE'] as const
}

export function getDeleteAdAccountsAdAccountIdCampaignAdPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>[0]
      options: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdAccountsAdAccountIdCampaignAdPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .campaign_ad_preview.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdAccountsAdAccountIdCampaignAdPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['delete']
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
  const mutationDefaults = getDeleteAdAccountsAdAccountIdCampaignAdPreviewMutationOptions<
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

export function getAdAccountsAdAccountIdCampaignsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaigns', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdCampaignsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdCampaignsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdCampaignsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .campaigns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdCampaignsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdCampaignsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdCampaignsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaigns', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdCampaignsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdCampaignsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/campaigns', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).campaigns.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdAccountsAdAccountIdCampaignsMutationOptions<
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

export function getAdAccountsAdAccountIdCampaignsAnalyticsQueryKey(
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

export function getAdAccountsAdAccountIdCampaignsAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdCampaignsAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdCampaignsAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .campaigns.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdCampaignsAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdCampaignsAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdCampaignsAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdCampaignsAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdCampaignsDeliveryEstimatesMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaigns/delivery_estimates',
    'POST',
  ] as const
}

export function getPostAdAccountsAdAccountIdCampaignsDeliveryEstimatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdCampaignsDeliveryEstimatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .campaigns.delivery_estimates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdCampaignsDeliveryEstimates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['campaigns']['delivery_estimates']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdCampaignsDeliveryEstimatesMutationOptions<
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

export function getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryKey(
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

export function getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .campaigns.targeting_analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdCampaignsTargetingAnalytics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdCampaignsTargetingAnalytics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdCampaignsCampaignIdQueryKey(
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

export function getAdAccountsAdAccountIdCampaignsCampaignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdCampaignsCampaignIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdCampaignsCampaignIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .campaigns(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignsCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdCampaignsCampaignIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCampaignsCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdCampaignsCampaignIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdConversionDeletionRequestsQueryKey(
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

export function getAdAccountsAdAccountIdConversionDeletionRequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdConversionDeletionRequestsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdConversionDeletionRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_deletion_requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdConversionDeletionRequests<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionDeletionRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdConversionDeletionRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdConversionDeletionRequests<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionDeletionRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdConversionDeletionRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdConversionDeletionRequestsMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_deletion_requests',
    'POST',
  ] as const
}

export function getPostAdAccountsAdAccountIdConversionDeletionRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdConversionDeletionRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_deletion_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdConversionDeletionRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdConversionDeletionRequestsMutationOptions<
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

export function getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryKey(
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

export function getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_deletion_requests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdConversionDeletionRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdConversionDeletionRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdAccountsAdAccountIdConversionDeletionRequestsRequestIdMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_deletion_requests/{request_id}',
    'DELETE',
  ] as const
}

export function getDeleteAdAccountsAdAccountIdConversionDeletionRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0],
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdAccountsAdAccountIdConversionDeletionRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_deletion_requests(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAdAccountsAdAccountIdConversionDeletionRequestsRequestIdMutationOptions<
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

export function getAdAccountsAdAccountIdConversionEqsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/conversion_eqs', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdConversionEqsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdConversionEqsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdConversionEqsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_eqs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdConversionEqs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionEqsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdConversionEqsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdConversionEqs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionEqsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdConversionEqsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdConversionSegmentsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/conversion_segments', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdConversionSegmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdConversionSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdConversionSegments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['conversion_segments']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdConversionSegmentsMutationOptions<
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

export function getDeleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_segments/{conversion_segment_id}',
    'DELETE',
  ] as const
}

export function getDeleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_segments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['delete']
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
    getDeleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdMutationOptions<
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

export function getPatchAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_segments/{conversion_segment_id}',
    'PATCH',
  ] as const
}

export function getPatchAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_segments(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdConversionSegmentsConversionSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']>['patch']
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
    getPatchAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdMutationOptions<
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

export function getAdAccountsAdAccountIdConversionTagsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/conversion_tags', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdConversionTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdConversionTagsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdConversionTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdConversionTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdConversionTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdConversionTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdConversionTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdConversionTagsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/conversion_tags', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdConversionTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdConversionTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).conversion_tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdConversionTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdConversionTagsMutationOptions<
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

export function getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_tags/ocpm_eligible',
    params,
  ] as const
}

export function getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_tags.ocpm_eligible.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdConversionTagsOcpmEligible<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdConversionTagsOcpmEligible<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdConversionTagsPageVisitQueryKey(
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

export function getAdAccountsAdAccountIdConversionTagsPageVisitQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdConversionTagsPageVisitQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdConversionTagsPageVisitQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_tags.page_visit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdConversionTagsPageVisit<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionTagsPageVisitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdConversionTagsPageVisitQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdConversionTagsPageVisit<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionTagsPageVisitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdConversionTagsPageVisitQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryKey(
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

export function getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .conversion_tags(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdConversionTagsConversionTagId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdConversionTagsConversionTagId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdCustomerListsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_lists', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdCustomerListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdCustomerListsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdCustomerListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .customer_lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdCustomerLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCustomerListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdCustomerListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdCustomerLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCustomerListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdCustomerListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdCustomerListsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_lists', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdCustomerListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdCustomerListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).customer_lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdCustomerLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdCustomerListsMutationOptions<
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

export function getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryKey(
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

export function getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .customer_lists(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdCustomerListsCustomerListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdCustomerListsCustomerListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchAdAccountsAdAccountIdCustomerListsCustomerListIdMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}',
    'PATCH',
  ] as const
}

export function getPatchAdAccountsAdAccountIdCustomerListsCustomerListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdCustomerListsCustomerListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .customer_lists(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdCustomerListsCustomerListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdCustomerListsCustomerListIdMutationOptions<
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

export function getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads',
    'POST',
  ] as const
}

export function getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .customer_lists(params2)
        .uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']['post']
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
    getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsMutationOptions<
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

export function getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryKey(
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

export function getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryKey
    >
  >({
    queryKey:
      getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .customer_lists(params2)
        .uploads(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRunMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads/{customer_list_upload_id}/run',
    'POST',
  ] as const
}

export function getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRunMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .customer_lists(params2)
        .uploads(params3)
        .run.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRunMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdCustomerSegmentsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_segments', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdCustomerSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdCustomerSegmentsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdCustomerSegmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .customer_segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdCustomerSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCustomerSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdCustomerSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdCustomerSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdCustomerSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdCustomerSegmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdCustomerSegmentsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_segments', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdCustomerSegmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdCustomerSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).customer_segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdCustomerSegments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['customer_segments']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdCustomerSegmentsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdCustomerSegmentsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/customer_segments', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdCustomerSegmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdCustomerSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .customer_segments.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdCustomerSegments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['customer_segments']['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdCustomerSegmentsMutationOptions<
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

export function getPostAdAccountsAdAccountIdEventsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/events', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['events']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['events']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdEventsMutationOptions<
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

export function getAdAccountsAdAccountIdInsightsAudiencesQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/insights/audiences', params] as const
}

export function getAdAccountsAdAccountIdInsightsAudiencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdInsightsAudiencesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdInsightsAudiencesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .insights.audiences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdInsightsAudiences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdInsightsAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdInsightsAudiencesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdInsightsAudiences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdInsightsAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdInsightsAudiencesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdKeywordsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/keywords', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdKeywordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdKeywordsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdKeywordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .keywords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdKeywords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdKeywordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdKeywords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdKeywordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdKeywordsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/keywords', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdKeywordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdKeywordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).keywords.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdKeywordsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdKeywordsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/keywords', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdKeywordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdKeywordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).keywords.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdAccountsAdAccountIdKeywordsMutationOptions<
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

export function getAdAccountsAdAccountIdKeywordsMetricsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/keywords/metrics', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdKeywordsMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdKeywordsMetricsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdKeywordsMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .keywords.metrics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdKeywordsMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdKeywordsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdKeywordsMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdKeywordsMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdKeywordsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdKeywordsMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdLabelsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdLabelsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdLabelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdLabelsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdLabelsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdLabelsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).labels.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdAccountsAdAccountIdLabelsMutationOptions<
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

export function getPostAdAccountsAdAccountIdLabelsLabelIdApplyMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels/{label_id}/apply', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdLabelsLabelIdApplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdLabelsLabelIdApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .labels(params2)
        .apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdLabelsLabelIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdLabelsLabelIdApplyMutationOptions<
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

export function getPostAdAccountsAdAccountIdLabelsLabelIdRemoveMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels/{label_id}/remove', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdLabelsLabelIdRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdLabelsLabelIdRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .labels(params2)
        .remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdLabelsLabelIdRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['remove']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdLabelsLabelIdRemoveMutationOptions<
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

export function getAdAccountsAdAccountIdLeadFormsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/lead_forms', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdLeadFormsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdLeadFormsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdLeadFormsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .lead_forms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdLeadForms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdLeadFormsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdLeadForms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdLeadFormsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdLeadFormsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/lead_forms', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdLeadFormsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdLeadFormsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).lead_forms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdLeadForms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdLeadFormsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdLeadFormsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/lead_forms', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdLeadFormsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdLeadFormsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).lead_forms.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdLeadForms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdAccountsAdAccountIdLeadFormsMutationOptions<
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

export function getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryKey(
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

export function getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .lead_forms(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdLeadFormsLeadFormId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdLeadFormsLeadFormId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdLeadFormsLeadFormIdTestMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/lead_forms/{lead_form_id}/test',
    'POST',
  ] as const
}

export function getPostAdAccountsAdAccountIdLeadFormsLeadFormIdTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdLeadFormsLeadFormIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .lead_forms(params2)
        .test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdLeadFormsLeadFormIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['test']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdLeadFormsLeadFormIdTestMutationOptions<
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

export function getAdAccountsAdAccountIdLeadsSubscriptionsQueryKey(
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

export function getAdAccountsAdAccountIdLeadsSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdLeadsSubscriptionsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdLeadsSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .leads.subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdLeadsSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadsSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdLeadsSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdLeadsSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadsSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdLeadsSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdLeadsSubscriptionsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/leads/subscriptions', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdLeadsSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdLeadsSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .leads.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdLeadsSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdLeadsSubscriptionsMutationOptions<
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

export function getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryKey(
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

export function getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .leads.subscriptions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/leads/subscriptions/{subscription_id}',
    'DELETE',
  ] as const
}

export function getDeleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .leads.subscriptions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['delete']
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
    getDeleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdMutationOptions<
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

export function getPostAdAccountsAdAccountIdLeadsExportMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/leads_export', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdLeadsExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdLeadsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).leads_export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdLeadsExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdLeadsExportMutationOptions<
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

export function getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryKey(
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

export function getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['leads_export']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .leads_export(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdLeadsExportLeadsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdLeadsExportLeadsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdMmmReportsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/mmm_reports', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdMmmReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdMmmReportsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdMmmReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .mmm_reports.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdMmmReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdMmmReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdMmmReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdMmmReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdMmmReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdMmmReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdMmmReportsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/mmm_reports', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdMmmReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdMmmReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).mmm_reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdMmmReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdMmmReportsMutationOptions<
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

export function getPostAdAccountsAdAccountIdMsotEventsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/msot/events', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdMsotEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdMsotEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).msot.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdMsotEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['msot']['events']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdMsotEventsMutationOptions<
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

export function getAdAccountsAdAccountIdOrderLinesQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/order_lines', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdOrderLinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdOrderLinesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdOrderLinesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .order_lines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdOrderLines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdOrderLinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdOrderLinesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdOrderLines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdOrderLinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdOrderLinesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryKey(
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

export function getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .order_lines(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdOrderLinesOrderLineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdOrderLinesOrderLineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdPinsAnalyticsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/pins/analytics', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdPinsAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdPinsAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdPinsAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .pins.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdPinsAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPinsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdPinsAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdPinsAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPinsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdPinsAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdProductGroupPromotionsQueryKey(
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

export function getAdAccountsAdAccountIdProductGroupPromotionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdProductGroupPromotionsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdProductGroupPromotionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .product_group_promotions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdProductGroupPromotions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdProductGroupPromotionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdProductGroupPromotionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdProductGroupPromotions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdProductGroupPromotionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdProductGroupPromotionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdProductGroupPromotionsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/product_group_promotions', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdProductGroupPromotionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdProductGroupPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .product_group_promotions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdProductGroupPromotions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['product_group_promotions']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdProductGroupPromotionsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdProductGroupPromotionsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/product_group_promotions', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdProductGroupPromotionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdProductGroupPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .product_group_promotions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdProductGroupPromotions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['product_group_promotions']['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdProductGroupPromotionsMutationOptions<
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

export function getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryKey(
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

export function getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .product_group_promotions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdProductGroupsAnalyticsQueryKey(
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

export function getAdAccountsAdAccountIdProductGroupsAnalyticsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdProductGroupsAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdProductGroupsAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .product_groups.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdProductGroupsAnalytics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdProductGroupsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdProductGroupsAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdProductGroupsAnalytics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdProductGroupsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdProductGroupsAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryKey(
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

export function getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .promotion_applied_entities.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdPromotionAppliedEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdPromotionAppliedEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdPromotionsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/promotions', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdPromotionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdPromotionsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdPromotionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .promotions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdPromotions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPromotionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdPromotionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdPromotions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPromotionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdPromotionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdPromotionsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/promotions', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdPromotionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).promotions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdPromotionsMutationOptions<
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

export function getPatchAdAccountsAdAccountIdPromotionsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/promotions', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdPromotionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).promotions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdAccountsAdAccountIdPromotionsMutationOptions<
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

export function getAdAccountsAdAccountIdPromotionsPromotionIdQueryKey(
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

export function getAdAccountsAdAccountIdPromotionsPromotionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdPromotionsPromotionIdQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdPromotionsPromotionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .promotions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdPromotionsPromotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPromotionsPromotionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdPromotionsPromotionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdPromotionsPromotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPromotionsPromotionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdPromotionsPromotionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAdAccountsAdAccountIdPromotionsPromotionIdMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/promotions/{promotion_id}',
    'DELETE',
  ] as const
}

export function getDeleteAdAccountsAdAccountIdPromotionsPromotionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdAccountsAdAccountIdPromotionsPromotionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .promotions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdAccountsAdAccountIdPromotionsPromotionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['delete']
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
  const mutationDefaults = getDeleteAdAccountsAdAccountIdPromotionsPromotionIdMutationOptions<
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

export function getAdAccountsAdAccountIdPublisherBlocklistsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/publisher_blocklists', params] as const
}

export function getAdAccountsAdAccountIdPublisherBlocklistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdPublisherBlocklistsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdPublisherBlocklistsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .publisher_blocklists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdPublisherBlocklists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPublisherBlocklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdPublisherBlocklistsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdPublisherBlocklists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdPublisherBlocklistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdPublisherBlocklistsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchAdAccountsAdAccountIdPublisherBlocklistsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/publisher_blocklists', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdPublisherBlocklistsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdPublisherBlocklistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .publisher_blocklists.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdPublisherBlocklists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['publisher_blocklists']['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdPublisherBlocklistsMutationOptions<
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

export function getAdAccountsAdAccountIdReportsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/reports', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdReportsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .reports.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdReportsMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/reports', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdReportsMutationOptions<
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

export function getAdAccountsAdAccountIdReportsBrandCategorySkuQueryKey(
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

export function getAdAccountsAdAccountIdReportsBrandCategorySkuQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdReportsBrandCategorySkuQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdReportsBrandCategorySkuQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .reports.brand_category_sku.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdReportsBrandCategorySku<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdReportsBrandCategorySkuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdReportsBrandCategorySkuQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdReportsBrandCategorySku<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdReportsBrandCategorySkuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdReportsBrandCategorySkuQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdReportsBrandCategorySkuMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/reports/brand_category_sku', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdReportsBrandCategorySkuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdReportsBrandCategorySkuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .reports.brand_category_sku.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdReportsBrandCategorySku<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdReportsBrandCategorySkuMutationOptions<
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

export function getDeleteAdAccountsAdAccountIdSandboxMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/sandbox', 'DELETE'] as const
}

export function getDeleteAdAccountsAdAccountIdSandboxMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdAccountsAdAccountIdSandboxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).sandbox.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdAccountsAdAccountIdSandbox<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['sandbox']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdAccountsAdAccountIdSandboxMutationOptions<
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

export function getAdAccountsAdAccountIdSchedulesQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/schedules', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdSchedulesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdSchedulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .schedules.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdSchedulesMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/schedules', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdAccountsAdAccountIdSchedulesMutationOptions<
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

export function getPatchAdAccountsAdAccountIdSchedulesMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/schedules', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ad_accounts(params).schedules.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdAccountsAdAccountIdSchedulesMutationOptions<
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

export function getAdAccountsAdAccountIdSsioAccountsQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ssio/accounts', params] as const
}

export function getAdAccountsAdAccountIdSsioAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdSsioAccountsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdSsioAccountsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ssio.accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdSsioAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSsioAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdSsioAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdSsioAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSsioAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdSsioAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdSsioInsertionOrdersMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ssio/insertion_orders', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdSsioInsertionOrdersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdSsioInsertionOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ssio.insertion_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdSsioInsertionOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdSsioInsertionOrdersMutationOptions<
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

export function getPatchAdAccountsAdAccountIdSsioInsertionOrdersMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ssio/insertion_orders', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdSsioInsertionOrdersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdSsioInsertionOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ssio.insertion_orders.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdSsioInsertionOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdSsioInsertionOrdersMutationOptions<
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

export function getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryKey(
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

export function getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ssio.insertion_orders.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdSsioInsertionOrdersStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdSsioInsertionOrdersStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryKey(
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

export function getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>['status']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ssio.insertion_orders(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdSsioOrderLinesQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ssio/order_lines', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdSsioOrderLinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdSsioOrderLinesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdSsioOrderLinesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .ssio.order_lines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdSsioOrderLines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSsioOrderLinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdSsioOrderLinesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdSsioOrderLines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdSsioOrderLinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdSsioOrderLinesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdTargetingAnalyticsQueryKey(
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

export function getAdAccountsAdAccountIdTargetingAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: Parameters<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdTargetingAnalyticsQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdTargetingAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .targeting_analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdTargetingAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdTargetingAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdAccountsAdAccountIdTargetingAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdTargetingAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdTargetingAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdTargetingAnalyticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdTargetingTemplatesQueryKey(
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

export function getAdAccountsAdAccountIdTargetingTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdTargetingTemplatesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdTargetingTemplatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .targeting_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdTargetingTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdTargetingTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdTargetingTemplatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdTargetingTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdTargetingTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdTargetingTemplatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdTargetingTemplatesMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/targeting_templates', 'POST'] as const
}

export function getPostAdAccountsAdAccountIdTargetingTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdTargetingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .targeting_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['targeting_templates']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdTargetingTemplatesMutationOptions<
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

export function getPatchAdAccountsAdAccountIdTargetingTemplatesMutationKey() {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/targeting_templates', 'PATCH'] as const
}

export function getPatchAdAccountsAdAccountIdTargetingTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ad_accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdAccountsAdAccountIdTargetingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .targeting_templates.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdAccountsAdAccountIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']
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
  const mutationDefaults = getPatchAdAccountsAdAccountIdTargetingTemplatesMutationOptions<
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

export function getAdAccountsAdAccountIdTemplatesQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/templates', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdTemplatesQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdTemplatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdAccountsAdAccountIdTemplatesTemplateIdReportsMutationKey() {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/templates/{template_id}/reports',
    'POST',
  ] as const
}

export function getPostAdAccountsAdAccountIdTemplatesTemplateIdReportsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['templates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdAccountsAdAccountIdTemplatesTemplateIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .templates(params2)
        .reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdAccountsAdAccountIdTemplatesTemplateIdReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  params2: Parameters<ReturnType<typeof client.ad_accounts>['templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ad_accounts>['templates']>['reports']['post']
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
  const mutationDefaults = getPostAdAccountsAdAccountIdTemplatesTemplateIdReportsMutationOptions<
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

export function getAdAccountsAdAccountIdTermsOfServiceQueryKey(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/terms_of_service', params, keyArgs] as const
}

export function getAdAccountsAdAccountIdTermsOfServiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: Parameters<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdAccountsAdAccountIdTermsOfServiceQueryKey>
  >({
    queryKey: getAdAccountsAdAccountIdTermsOfServiceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ad_accounts(params)
        .terms_of_service.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdAccountsAdAccountIdTermsOfService<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdTermsOfServiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdAccountsAdAccountIdTermsOfServiceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdAccountsAdAccountIdTermsOfService<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ad_accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdAccountsAdAccountIdTermsOfServiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdAccountsAdAccountIdTermsOfServiceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdvancedAuctionItemsGetMutationKey() {
  return ['advanced_auction', '/advanced_auction/items/get', 'POST'] as const
}

export function getPostAdvancedAuctionItemsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.advanced_auction.items.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.advanced_auction.items.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.advanced_auction.items.get.post>[0]
      options?: Parameters<typeof client.advanced_auction.items.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdvancedAuctionItemsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.advanced_auction.items.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdvancedAuctionItemsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.advanced_auction.items.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.advanced_auction.items.get.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.advanced_auction.items.get.post>[0]
          options?: Parameters<typeof client.advanced_auction.items.get.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdvancedAuctionItemsGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdvancedAuctionItemsSubmitMutationKey() {
  return ['advanced_auction', '/advanced_auction/items/submit', 'POST'] as const
}

export function getPostAdvancedAuctionItemsSubmitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.advanced_auction.items.submit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.advanced_auction.items.submit.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.advanced_auction.items.submit.post>[0]
      options?: Parameters<typeof client.advanced_auction.items.submit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdvancedAuctionItemsSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.advanced_auction.items.submit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdvancedAuctionItemsSubmit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.advanced_auction.items.submit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.advanced_auction.items.submit.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.advanced_auction.items.submit.post>[0]
          options?: Parameters<typeof client.advanced_auction.items.submit.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdvancedAuctionItemsSubmitMutationOptions<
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

export function getBoardsQueryKey(options?: Parameters<typeof client.boards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards', keyArgs] as const
}

export function getBoardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.boards.get>>['error'], null>,
>(options?: Parameters<typeof client.boards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsQueryKey>
  >({
    queryKey: getBoardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.boards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBoards<
  TData = Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.boards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBoardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBoards<
  TData = Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.boards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBoardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBoardsMutationKey() {
  return ['boards', '/boards', 'POST'] as const
}

export function getPostBoardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.boards.post>[0]
      options?: Parameters<typeof client.boards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoards<
  TError = Exclude<Awaited<ReturnType<typeof client.boards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.boards.post>[0]
          options?: Parameters<typeof client.boards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBoardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBoardsBoardIdQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{board_id}', params, keyArgs] as const
}

export function getBoardsBoardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsBoardIdQueryKey>
  >({
    queryKey: getBoardsBoardIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsBoardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBoardsBoardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBoardsBoardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBoardsBoardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteBoardsBoardIdMutationKey() {
  return ['boards', '/boards/{board_id}', 'DELETE'] as const
}

export function getDeleteBoardsBoardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBoardsBoardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBoardsBoardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.boards>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.boards>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBoardsBoardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBoardsBoardIdMutationKey() {
  return ['boards', '/boards/{board_id}', 'PATCH'] as const
}

export function getPatchBoardsBoardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBoardsBoardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBoardsBoardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.boards>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBoardsBoardIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBoardsBoardIdPinsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{board_id}/pins', params, keyArgs] as const
}

export function getBoardsBoardIdPinsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsBoardIdPinsQueryKey>
  >({
    queryKey: getBoardsBoardIdPinsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .pins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsBoardIdPins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBoardsBoardIdPinsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBoardsBoardIdPins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBoardsBoardIdPinsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBoardsBoardIdSectionsQueryKey(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{board_id}/sections', params, keyArgs] as const
}

export function getBoardsBoardIdSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: Parameters<ReturnType<typeof client.boards>['sections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsBoardIdSectionsQueryKey>
  >({
    queryKey: getBoardsBoardIdSectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsBoardIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBoardsBoardIdSectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsBoardIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBoardsBoardIdSectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBoardsBoardIdSectionsMutationKey() {
  return ['boards', '/boards/{board_id}/sections', 'POST'] as const
}

export function getPostBoardsBoardIdSectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.boards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.boards>['sections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.boards>['sections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBoardsBoardIdSectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).sections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBoardsBoardIdSections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.boards>['sections']['post']>[0]
          options?: Parameters<ReturnType<typeof client.boards>['sections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBoardsBoardIdSectionsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBoardsBoardIdSectionsSectionIdMutationKey() {
  return ['boards', '/boards/{board_id}/sections/{section_id}', 'DELETE'] as const
}

export function getDeleteBoardsBoardIdSectionsSectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBoardsBoardIdSectionsSectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).sections(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBoardsBoardIdSectionsSectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.boards>['sections']>['delete']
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
  const mutationDefaults = getDeleteBoardsBoardIdSectionsSectionIdMutationOptions<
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

export function getPatchBoardsBoardIdSectionsSectionIdMutationKey() {
  return ['boards', '/boards/{board_id}/sections/{section_id}', 'PATCH'] as const
}

export function getPatchBoardsBoardIdSectionsSectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBoardsBoardIdSectionsSectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.boards(params).sections(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBoardsBoardIdSectionsSectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBoardsBoardIdSectionsSectionIdMutationOptions<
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

export function getBoardsBoardIdSectionsSectionIdPinsQueryKey(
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

export function getBoardsBoardIdSectionsSectionIdPinsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.boards>[0],
  params2: Parameters<ReturnType<typeof client.boards>['sections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoardsBoardIdSectionsSectionIdPinsQueryKey>
  >({
    queryKey: getBoardsBoardIdSectionsSectionIdPinsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .boards(params)
        .sections(params2)
        .pins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoardsBoardIdSectionsSectionIdPins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdSectionsSectionIdPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBoardsBoardIdSectionsSectionIdPinsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoardsBoardIdSectionsSectionIdPins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoardsBoardIdSectionsSectionIdPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBoardsBoardIdSectionsSectionIdPinsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsMutationKey() {
  return [
    'business_access',
    '/business_access/business_hierarchy/{business_hierarchy_id}/brand_accounts',
    'POST',
  ] as const
}

export function getPostBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.business_access.business_hierarchy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.business_access
        .business_hierarchy(params)
        .brand_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.business_access.business_hierarchy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']['post']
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
    getPostBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsMutationOptions<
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

export function getPatchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountIdMutationKey() {
  return [
    'business_access',
    '/business_access/business_hierarchy/{business_hierarchy_id}/brand_accounts/{brand_account_id}',
    'PATCH',
  ] as const
}

export function getPatchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.business_access.business_hierarchy>[0],
  params2: Parameters<
    ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.business_access
        .business_hierarchy(params)
        .brand_accounts(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.business_access.business_hierarchy>[0],
  params2: Parameters<
    ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPatchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountIdMutationOptions<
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

export function getPostBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessActionMutationKey() {
  return [
    'business_access',
    '/business_access/business_rmn_invites/{business_relationship_invite_id}/auth_process_action',
    'POST',
  ] as const
}

export function getPostBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessActionMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.business_access.business_rmn_invites>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.business_access
        .business_rmn_invites(params)
        .auth_process_action.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.business_access.business_rmn_invites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessActionMutationOptions<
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

export function getBusinessesEmployersQueryKey(
  options?: Parameters<typeof client.businesses.employers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/employers', keyArgs] as const
}

export function getBusinessesEmployersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.businesses.employers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.employers.get>>['error'], null>,
>(options?: Parameters<typeof client.businesses.employers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.businesses.employers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesEmployersQueryKey>
  >({
    queryKey: getBusinessesEmployersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.businesses.employers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesEmployers<
  TData = Extract<
    Awaited<ReturnType<typeof client.businesses.employers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.employers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.businesses.employers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesEmployersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.businesses.employers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBusinessesEmployersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBusinessesEmployers<
  TData = Extract<
    Awaited<ReturnType<typeof client.businesses.employers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.employers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.businesses.employers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesEmployersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.businesses.employers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBusinessesEmployersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchBusinessesInvitesMutationKey() {
  return ['businesses', '/businesses/invites', 'PATCH'] as const
}

export function getPatchBusinessesInvitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.invites.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.businesses.invites.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.businesses.invites.patch>[0]
      options?: Parameters<typeof client.businesses.invites.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses.invites.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessesInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.invites.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.businesses.invites.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.businesses.invites.patch>[0]
          options?: Parameters<typeof client.businesses.invites.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBusinessesInvitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdAdAccountRequestsQueryKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['ad_account_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/ad_account_requests', params, keyArgs] as const
}

export function getBusinessesBusinessIdAdAccountRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['ad_account_requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdAdAccountRequestsQueryKey>
  >({
    queryKey: getBusinessesBusinessIdAdAccountRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .ad_account_requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdAdAccountRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAdAccountRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['ad_account_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdAdAccountRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdAdAccountRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAdAccountRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['ad_account_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdAdAccountRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBusinessesBusinessIdAdAccountRequestsAcceptMutationKey() {
  return ['businesses', '/businesses/{business_id}/ad_account_requests/accept', 'POST'] as const
}

export function getPostBusinessesBusinessIdAdAccountRequestsAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesBusinessIdAdAccountRequestsAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .ad_account_requests.accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessesBusinessIdAdAccountRequestsAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['ad_account_requests']['accept']['post']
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
  const mutationDefaults = getPostBusinessesBusinessIdAdAccountRequestsAcceptMutationOptions<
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

export function getPostBusinessesBusinessIdAdAccountRequestsRejectMutationKey() {
  return ['businesses', '/businesses/{business_id}/ad_account_requests/reject', 'POST'] as const
}

export function getPostBusinessesBusinessIdAdAccountRequestsRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesBusinessIdAdAccountRequestsRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .ad_account_requests.reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessesBusinessIdAdAccountRequestsReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['ad_account_requests']['reject']['post']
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
  const mutationDefaults = getPostBusinessesBusinessIdAdAccountRequestsRejectMutationOptions<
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

export function getBusinessesBusinessIdAnalyticsQueryKey(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<ReturnType<typeof client.businesses>['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/analytics', params, keyArgs] as const
}

export function getBusinessesBusinessIdAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<ReturnType<typeof client.businesses>['analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdAnalyticsQueryKey>
  >({
    queryKey: getBusinessesBusinessIdAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.businesses>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBusinessesBusinessIdAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.businesses>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryKey(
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

export function getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<
    ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryKey>
  >({
    queryKey: getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .analytics.aggregated_timeline.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdAnalyticsAggregatedTimeline<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdAnalyticsAggregatedTimeline<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBusinessesBusinessIdAssetGroupsMutationKey() {
  return ['businesses', '/businesses/{business_id}/asset_groups', 'POST'] as const
}

export function getPostBusinessesBusinessIdAssetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesBusinessIdAssetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).asset_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessesBusinessIdAssetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBusinessesBusinessIdAssetGroupsMutationOptions<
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

export function getDeleteBusinessesBusinessIdAssetGroupsMutationKey() {
  return ['businesses', '/businesses/{business_id}/asset_groups', 'DELETE'] as const
}

export function getDeleteBusinessesBusinessIdAssetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBusinessesBusinessIdAssetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).asset_groups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBusinessesBusinessIdAssetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBusinessesBusinessIdAssetGroupsMutationOptions<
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

export function getPatchBusinessesBusinessIdAssetGroupsMutationKey() {
  return ['businesses', '/businesses/{business_id}/asset_groups', 'PATCH'] as const
}

export function getPatchBusinessesBusinessIdAssetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesBusinessIdAssetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).asset_groups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessesBusinessIdAssetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.businesses>['asset_groups']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBusinessesBusinessIdAssetGroupsMutationOptions<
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

export function getBusinessesBusinessIdAssetsQueryKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/assets', params, keyArgs] as const
}

export function getBusinessesBusinessIdAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdAssetsQueryKey>
  >({
    queryKey: getBusinessesBusinessIdAssetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdAssetsAssetIdMembersQueryKey(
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

export function getBusinessesBusinessIdAssetsAssetIdMembersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdAssetsAssetIdMembersQueryKey>
  >({
    queryKey: getBusinessesBusinessIdAssetsAssetIdMembersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .assets(params2)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdAssetsAssetIdMembers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAssetsAssetIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdAssetsAssetIdMembersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdAssetsAssetIdMembers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAssetsAssetIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdAssetsAssetIdMembersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdAssetsAssetIdPartnersQueryKey(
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

export function getBusinessesBusinessIdAssetsAssetIdPartnersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdAssetsAssetIdPartnersQueryKey>
  >({
    queryKey: getBusinessesBusinessIdAssetsAssetIdPartnersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .assets(params2)
        .partners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdAssetsAssetIdPartners<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAssetsAssetIdPartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdAssetsAssetIdPartnersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdAssetsAssetIdPartners<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAssetsAssetIdPartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdAssetsAssetIdPartnersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdAudiencesQueryKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['audiences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/audiences', params, keyArgs] as const
}

export function getBusinessesBusinessIdAudiencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['audiences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdAudiencesQueryKey>
  >({
    queryKey: getBusinessesBusinessIdAudiencesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .audiences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdAudiences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['audiences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdAudiencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdAudiences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAudiencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['audiences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdAudiencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchBusinessesBusinessIdAudiencesAdAccountsSharedMutationKey() {
  return ['businesses', '/businesses/{business_id}/audiences/ad_accounts/shared', 'PATCH'] as const
}

export function getPatchBusinessesBusinessIdAudiencesAdAccountsSharedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesBusinessIdAudiencesAdAccountsSharedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .audiences.ad_accounts.shared.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['audiences']['ad_accounts']['shared']['patch']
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
  const mutationDefaults = getPatchBusinessesBusinessIdAudiencesAdAccountsSharedMutationOptions<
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

export function getPatchBusinessesBusinessIdAudiencesBusinessesSharedMutationKey() {
  return ['businesses', '/businesses/{business_id}/audiences/businesses/shared', 'PATCH'] as const
}

export function getPatchBusinessesBusinessIdAudiencesBusinessesSharedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesBusinessIdAudiencesBusinessesSharedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .audiences.businesses.shared.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessesBusinessIdAudiencesBusinessesShared<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['audiences']['businesses']['shared']['patch']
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
  const mutationDefaults = getPatchBusinessesBusinessIdAudiencesBusinessesSharedMutationOptions<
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

export function getBusinessesBusinessIdAudiencesSharedAccountsQueryKey(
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

export function getBusinessesBusinessIdAudiencesSharedAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<
    ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdAudiencesSharedAccountsQueryKey>
  >({
    queryKey: getBusinessesBusinessIdAudiencesSharedAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .audiences.shared.accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdAudiencesSharedAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAudiencesSharedAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBusinessesBusinessIdAudiencesSharedAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdAudiencesSharedAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdAudiencesSharedAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdAudiencesSharedAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdInvitesQueryKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['invites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/invites', params, keyArgs] as const
}

export function getBusinessesBusinessIdInvitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['invites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdInvitesQueryKey>
  >({
    queryKey: getBusinessesBusinessIdInvitesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .invites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdInvites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['invites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdInvitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdInvites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['invites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdInvitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBusinessesBusinessIdInvitesMutationKey() {
  return ['businesses', '/businesses/{business_id}/invites', 'POST'] as const
}

export function getPostBusinessesBusinessIdInvitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesBusinessIdInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessesBusinessIdInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[0]
          options?: Parameters<ReturnType<typeof client.businesses>['invites']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBusinessesBusinessIdInvitesMutationOptions<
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

export function getDeleteBusinessesBusinessIdInvitesMutationKey() {
  return ['businesses', '/businesses/{business_id}/invites', 'DELETE'] as const
}

export function getDeleteBusinessesBusinessIdInvitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBusinessesBusinessIdInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).invites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBusinessesBusinessIdInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.businesses>['invites']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBusinessesBusinessIdInvitesMutationOptions<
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

export function getPostBusinessesBusinessIdInvitesAssetsAccessMutationKey() {
  return ['businesses', '/businesses/{business_id}/invites/assets/access', 'POST'] as const
}

export function getPostBusinessesBusinessIdInvitesAssetsAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['invites']['assets']['access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.businesses>['invites']['assets']['access']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesBusinessIdInvitesAssetsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .invites.assets.access.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessesBusinessIdInvitesAssetsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['invites']['assets']['access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.businesses>['invites']['assets']['access']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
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
  const mutationDefaults = getPostBusinessesBusinessIdInvitesAssetsAccessMutationOptions<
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

export function getBusinessesBusinessIdMembersQueryKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/members', params, keyArgs] as const
}

export function getBusinessesBusinessIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdMembersQueryKey>
  >({
    queryKey: getBusinessesBusinessIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBusinessesBusinessIdMembersMutationKey() {
  return ['businesses', '/businesses/{business_id}/members', 'DELETE'] as const
}

export function getDeleteBusinessesBusinessIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBusinessesBusinessIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).members.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBusinessesBusinessIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.businesses>['members']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBusinessesBusinessIdMembersMutationOptions<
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

export function getPatchBusinessesBusinessIdMembersMutationKey() {
  return ['businesses', '/businesses/{business_id}/members', 'PATCH'] as const
}

export function getPatchBusinessesBusinessIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesBusinessIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).members.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessesBusinessIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.businesses>['members']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBusinessesBusinessIdMembersMutationOptions<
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

export function getDeleteBusinessesBusinessIdMembersAssetsAccessMutationKey() {
  return ['businesses', '/businesses/{business_id}/members/assets/access', 'DELETE'] as const
}

export function getDeleteBusinessesBusinessIdMembersAssetsAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBusinessesBusinessIdMembersAssetsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .members.assets.access.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBusinessesBusinessIdMembersAssetsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['members']['assets']['access']['delete']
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
  const mutationDefaults = getDeleteBusinessesBusinessIdMembersAssetsAccessMutationOptions<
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

export function getPatchBusinessesBusinessIdMembersAssetsAccessMutationKey() {
  return ['businesses', '/businesses/{business_id}/members/assets/access', 'PATCH'] as const
}

export function getPatchBusinessesBusinessIdMembersAssetsAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesBusinessIdMembersAssetsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .members.assets.access.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessesBusinessIdMembersAssetsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.businesses>['members']['assets']['access']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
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
  const mutationDefaults = getPatchBusinessesBusinessIdMembersAssetsAccessMutationOptions<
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

export function getBusinessesBusinessIdMembersMemberIdAssetsQueryKey(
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

export function getBusinessesBusinessIdMembersMemberIdAssetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['members']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdMembersMemberIdAssetsQueryKey>
  >({
    queryKey: getBusinessesBusinessIdMembersMemberIdAssetsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .members(params2)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdMembersMemberIdAssets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdMembersMemberIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdMembersMemberIdAssetsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdMembersMemberIdAssets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdMembersMemberIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdMembersMemberIdAssetsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdPartnersQueryKey(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['partners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/partners', params, keyArgs] as const
}

export function getBusinessesBusinessIdPartnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: Parameters<ReturnType<typeof client.businesses>['partners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdPartnersQueryKey>
  >({
    queryKey: getBusinessesBusinessIdPartnersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .partners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdPartners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdPartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['partners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdPartnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdPartners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdPartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businesses>['partners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdPartnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBusinessesBusinessIdPartnersMutationKey() {
  return ['businesses', '/businesses/{business_id}/partners', 'DELETE'] as const
}

export function getDeleteBusinessesBusinessIdPartnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBusinessesBusinessIdPartnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).partners.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBusinessesBusinessIdPartners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.businesses>['partners']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBusinessesBusinessIdPartnersMutationOptions<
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

export function getDeleteBusinessesBusinessIdPartnersAssetsMutationKey() {
  return ['businesses', '/businesses/{business_id}/partners/assets', 'DELETE'] as const
}

export function getDeleteBusinessesBusinessIdPartnersAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBusinessesBusinessIdPartnersAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).partners.assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBusinessesBusinessIdPartnersAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['partners']['assets']['delete']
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
  const mutationDefaults = getDeleteBusinessesBusinessIdPartnersAssetsMutationOptions<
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

export function getPatchBusinessesBusinessIdPartnersAssetsMutationKey() {
  return ['businesses', '/businesses/{business_id}/partners/assets', 'PATCH'] as const
}

export function getPatchBusinessesBusinessIdPartnersAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesBusinessIdPartnersAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businesses(params).partners.assets.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessesBusinessIdPartnersAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.businesses>['partners']['assets']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['partners']['assets']['patch']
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
  const mutationDefaults = getPatchBusinessesBusinessIdPartnersAssetsMutationOptions<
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

export function getPostBusinessesBusinessIdPartnersPartnerIdAdAccountRequestMutationKey() {
  return [
    'businesses',
    '/businesses/{business_id}/partners/{partner_id}/ad_account_request',
    'POST',
  ] as const
}

export function getPostBusinessesBusinessIdPartnersPartnerIdAdAccountRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_request']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_request']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_request']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesBusinessIdPartnersPartnerIdAdAccountRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .partners(params2)
        .ad_account_request.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
    getPostBusinessesBusinessIdPartnersPartnerIdAdAccountRequestMutationOptions<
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

export function getDeleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdMutationKey() {
  return [
    'businesses',
    '/businesses/{business_id}/partners/{partner_id}/ad_account_requests/{agency_owned_ad_account_request_id}',
    'DELETE',
  ] as const
}

export function getDeleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .partners(params2)
        .ad_account_requests(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdMutationKey() {
  return [
    'businesses',
    '/businesses/{business_id}/partners/{partner_id}/ad_account_requests/{agency_owned_ad_account_request_id}',
    'PATCH',
  ] as const
}

export function getPatchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .partners(params2)
        .ad_account_requests(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPatchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdPartnersPartnerIdAssetsQueryKey(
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

export function getBusinessesBusinessIdPartnersPartnerIdAssetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['partners']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdPartnersPartnerIdAssetsQueryKey>
  >({
    queryKey: getBusinessesBusinessIdPartnersPartnerIdAssetsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .partners(params2)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdPartnersPartnerIdAssets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdPartnersPartnerIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdPartnersPartnerIdAssetsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdPartnersPartnerIdAssets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdPartnersPartnerIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdPartnersPartnerIdAssetsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBusinessesBusinessIdRequestsAssetsAccessMutationKey() {
  return ['businesses', '/businesses/{business_id}/requests/assets/access', 'POST'] as const
}

export function getPostBusinessesBusinessIdRequestsAssetsAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['requests']['assets']['access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.businesses>['requests']['assets']['access']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesBusinessIdRequestsAssetsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .requests.assets.access.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessesBusinessIdRequestsAssetsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.businesses>['requests']['assets']['access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.businesses>['requests']['assets']['access']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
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
  const mutationDefaults = getPostBusinessesBusinessIdRequestsAssetsAccessMutationOptions<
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

export function getBusinessesBusinessIdRmnContractsContractIdQueryKey(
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

export function getBusinessesBusinessIdRmnContractsContractIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdRmnContractsContractIdQueryKey>
  >({
    queryKey: getBusinessesBusinessIdRmnContractsContractIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .rmn.contracts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdRmnContractsContractId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdRmnContractsContractIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdRmnContractsContractIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdRmnContractsContractId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdRmnContractsContractIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdRmnContractsContractIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchBusinessesBusinessIdRmnContractsContractIdProcessMutationKey() {
  return [
    'businesses',
    '/businesses/{business_id}/rmn/contracts/{contract_id}/process',
    'PATCH',
  ] as const
}

export function getPatchBusinessesBusinessIdRmnContractsContractIdProcessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesBusinessIdRmnContractsContractIdProcessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .rmn.contracts(params2)
        .process.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.businesses>['rmn']['contracts']
              >['process']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['process']['patch']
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
  const mutationDefaults = getPatchBusinessesBusinessIdRmnContractsContractIdProcessMutationOptions<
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

export function getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryKey(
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

export function getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['allowed_domains']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['allowed_domains']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryKey>
  >({
    queryKey: getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .rmn.partners(params2)
        .allowed_domains.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['allowed_domains']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['allowed_domains']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['allowed_domains']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['allowed_domains']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryKey(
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

export function getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['contracts']['history']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.businesses>['rmn']['partners']
    >['contracts']['history']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryKey>
  >({
    queryKey: getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .businesses(params)
        .rmn.partners(params2)
        .contracts.history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['contracts']['history']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.businesses>['rmn']['partners']
      >['contracts']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.businesses>['rmn']['partners']
        >['contracts']['history']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.businesses>['rmn']['partners']
      >['contracts']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBusinessesBusinessIdRmnPartnersPartnerIdInviteMutationKey() {
  return [
    'businesses',
    '/businesses/{business_id}/rmn/partners/{partner_id}/invite',
    'POST',
  ] as const
}

export function getPostBusinessesBusinessIdRmnPartnersPartnerIdInviteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessesBusinessIdRmnPartnersPartnerIdInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .rmn.partners(params2)
        .invite.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['invite']['post']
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
  const mutationDefaults = getPostBusinessesBusinessIdRmnPartnersPartnerIdInviteMutationOptions<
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

export function getPatchBusinessesBusinessIdSystemUsersSystemUserIdMutationKey() {
  return ['businesses', '/businesses/{business_id}/system_users/{system_user_id}', 'PATCH'] as const
}

export function getPatchBusinessesBusinessIdSystemUsersSystemUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['system_users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessesBusinessIdSystemUsersSystemUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .businesses(params)
        .system_users(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessesBusinessIdSystemUsersSystemUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.businesses>[0],
  params2: Parameters<ReturnType<typeof client.businesses>['system_users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.businesses>['system_users']>['patch']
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
  const mutationDefaults = getPatchBusinessesBusinessIdSystemUsersSystemUserIdMutationOptions<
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

export function getCatalogsQueryKey(options?: Parameters<typeof client.catalogs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs', keyArgs] as const
}

export function getCatalogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(options?: Parameters<typeof client.catalogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsQueryKey>
  >({
    queryKey: getCatalogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogs<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCatalogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalogs<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCatalogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCatalogsMutationKey() {
  return ['catalogs', '/catalogs', 'POST'] as const
}

export function getPostCatalogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.post>[0]
      options?: Parameters<typeof client.catalogs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.post>[0]
          options?: Parameters<typeof client.catalogs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCatalogsAvailableFilterValuesQueryKey(
  options: Parameters<typeof client.catalogs.available_filter_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/available_filter_values', keyArgs] as const
}

export function getCatalogsAvailableFilterValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.catalogs.available_filter_values.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsAvailableFilterValuesQueryKey>
  >({
    queryKey: getCatalogsAvailableFilterValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.available_filter_values.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsAvailableFilterValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsAvailableFilterValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.available_filter_values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCatalogsAvailableFilterValuesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsAvailableFilterValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsAvailableFilterValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.available_filter_values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCatalogsAvailableFilterValuesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCatalogsFeedsQueryKey(
  options?: Parameters<typeof client.catalogs.feeds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/feeds', keyArgs] as const
}

export function getCatalogsFeedsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.feeds.get>>['error'], null>,
>(options?: Parameters<typeof client.catalogs.feeds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsFeedsQueryKey>
  >({
    queryKey: getCatalogsFeedsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.feeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCatalogsFeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalogsFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCatalogsFeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCatalogsFeedsMutationKey() {
  return ['catalogs', '/catalogs/feeds', 'POST'] as const
}

export function getPostCatalogsFeedsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.feeds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.feeds.post>[0]
      options?: Parameters<typeof client.catalogs.feeds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsFeedsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.feeds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.feeds.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.feeds.post>[0]
          options?: Parameters<typeof client.catalogs.feeds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsFeedsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCatalogsFeedsFeedIdQueryKey(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/feeds/{feed_id}', params, keyArgs] as const
}

export function getCatalogsFeedsFeedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsFeedsFeedIdQueryKey>
  >({
    queryKey: getCatalogsFeedsFeedIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs
        .feeds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsFeedsFeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsFeedsFeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.feeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsFeedsFeedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsFeedsFeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsFeedsFeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.feeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsFeedsFeedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCatalogsFeedsFeedIdMutationKey() {
  return ['catalogs', '/catalogs/feeds/{feed_id}', 'DELETE'] as const
}

export function getDeleteCatalogsFeedsFeedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs.feeds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCatalogsFeedsFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.feeds(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCatalogsFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs.feeds>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCatalogsFeedsFeedIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCatalogsFeedsFeedIdMutationKey() {
  return ['catalogs', '/catalogs/feeds/{feed_id}', 'PATCH'] as const
}

export function getPatchCatalogsFeedsFeedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs.feeds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCatalogsFeedsFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.feeds(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCatalogsFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs.feeds>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCatalogsFeedsFeedIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCatalogsFeedsFeedIdIngestMutationKey() {
  return ['catalogs', '/catalogs/feeds/{feed_id}/ingest', 'POST'] as const
}

export function getPostCatalogsFeedsFeedIdIngestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs.feeds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsFeedsFeedIdIngestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.feeds(params).ingest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsFeedsFeedIdIngest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs.feeds>['ingest']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsFeedsFeedIdIngestMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCatalogsFeedsFeedIdProcessingResultsQueryKey(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/feeds/{feed_id}/processing_results', params, keyArgs] as const
}

export function getCatalogsFeedsFeedIdProcessingResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsFeedsFeedIdProcessingResultsQueryKey>
  >({
    queryKey: getCatalogsFeedsFeedIdProcessingResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs
        .feeds(params)
        .processing_results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsFeedsFeedIdProcessingResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsFeedsFeedIdProcessingResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsFeedsFeedIdProcessingResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsFeedsFeedIdProcessingResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.feeds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsFeedsFeedIdProcessingResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsFeedsFeedIdProcessingResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCatalogsItemsMutationKey() {
  return ['catalogs', '/catalogs/items', 'POST'] as const
}

export function getPostCatalogsItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.items.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.items.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.items.post>[0]
      options?: Parameters<typeof client.catalogs.items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsItems<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.items.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.items.post>[0]
          options?: Parameters<typeof client.catalogs.items.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCatalogsItemsBatchMutationKey() {
  return ['catalogs', '/catalogs/items/batch', 'POST'] as const
}

export function getPostCatalogsItemsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.items.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.items.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.items.batch.post>[0]
      options?: Parameters<typeof client.catalogs.items.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsItemsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.items.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsItemsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.items.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.items.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.items.batch.post>[0]
          options?: Parameters<typeof client.catalogs.items.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsItemsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCatalogsItemsBatchBatchIdQueryKey(
  params: Parameters<typeof client.catalogs.items.batch>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.items.batch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/items/batch/{batch_id}', params, keyArgs] as const
}

export function getCatalogsItemsBatchBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.items.batch>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.items.batch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsItemsBatchBatchIdQueryKey>
  >({
    queryKey: getCatalogsItemsBatchBatchIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.items
        .batch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsItemsBatchBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.items.batch>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsItemsBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.items.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsItemsBatchBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsItemsBatchBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.items.batch>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsItemsBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.items.batch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsItemsBatchBatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryKey(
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

export function getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.processing_results>[0],
  options?: Parameters<
    ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryKey>
  >({
    queryKey: getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs
        .processing_results(params)
        .item_issues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsProcessingResultsProcessingResultIdItemIssues<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.processing_results>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsProcessingResultsProcessingResultIdItemIssues<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.processing_results>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCatalogsProductGroupsQueryKey(
  options?: Parameters<typeof client.catalogs.product_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/product_groups', keyArgs] as const
}

export function getCatalogsProductGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.product_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.catalogs.product_groups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsProductGroupsQueryKey>
  >({
    queryKey: getCatalogsProductGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.product_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsProductGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.product_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProductGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.product_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCatalogsProductGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalogsProductGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.product_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProductGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.product_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCatalogsProductGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCatalogsProductGroupsMutationKey() {
  return ['catalogs', '/catalogs/product_groups', 'POST'] as const
}

export function getPostCatalogsProductGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.product_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.product_groups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.product_groups.post>[0]
      options?: Parameters<typeof client.catalogs.product_groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsProductGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.product_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsProductGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.product_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.product_groups.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.product_groups.post>[0]
          options?: Parameters<typeof client.catalogs.product_groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsProductGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCatalogsProductGroupsMultipleMutationKey() {
  return ['catalogs', '/catalogs/product_groups/multiple', 'POST'] as const
}

export function getPostCatalogsProductGroupsMultipleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.product_groups.multiple.post>[0]
      options?: Parameters<typeof client.catalogs.product_groups.multiple.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsProductGroupsMultipleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.product_groups.multiple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsProductGroupsMultiple<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.product_groups.multiple.post>[0]
          options?: Parameters<typeof client.catalogs.product_groups.multiple.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsProductGroupsMultipleMutationOptions<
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

export function getDeleteCatalogsProductGroupsMultipleMutationKey() {
  return ['catalogs', '/catalogs/product_groups/multiple', 'DELETE'] as const
}

export function getDeleteCatalogsProductGroupsMultipleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.catalogs.product_groups.multiple.delete>[0]
      options: Parameters<typeof client.catalogs.product_groups.multiple.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCatalogsProductGroupsMultipleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.product_groups.multiple.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCatalogsProductGroupsMultiple<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.product_groups.multiple.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.catalogs.product_groups.multiple.delete>[0]
          options: Parameters<typeof client.catalogs.product_groups.multiple.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCatalogsProductGroupsMultipleMutationOptions<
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

export function getCatalogsProductGroupsProductGroupIdQueryKey(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/product_groups/{product_group_id}', params, keyArgs] as const
}

export function getCatalogsProductGroupsProductGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsProductGroupsProductGroupIdQueryKey>
  >({
    queryKey: getCatalogsProductGroupsProductGroupIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs
        .product_groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsProductGroupsProductGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProductGroupsProductGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsProductGroupsProductGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsProductGroupsProductGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProductGroupsProductGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsProductGroupsProductGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCatalogsProductGroupsProductGroupIdMutationKey() {
  return ['catalogs', '/catalogs/product_groups/{product_group_id}', 'DELETE'] as const
}

export function getDeleteCatalogsProductGroupsProductGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs.product_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCatalogsProductGroupsProductGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.product_groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCatalogsProductGroupsProductGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCatalogsProductGroupsProductGroupIdMutationOptions<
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

export function getPatchCatalogsProductGroupsProductGroupIdMutationKey() {
  return ['catalogs', '/catalogs/product_groups/{product_group_id}', 'PATCH'] as const
}

export function getPatchCatalogsProductGroupsProductGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs.product_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCatalogsProductGroupsProductGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.product_groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCatalogsProductGroupsProductGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCatalogsProductGroupsProductGroupIdMutationOptions<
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

export function getCatalogsProductGroupsProductGroupIdProductCountsQueryKey(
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

export function getCatalogsProductGroupsProductGroupIdProductCountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: Parameters<
    ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsProductGroupsProductGroupIdProductCountsQueryKey>
  >({
    queryKey: getCatalogsProductGroupsProductGroupIdProductCountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs
        .product_groups(params)
        .product_counts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsProductGroupsProductGroupIdProductCounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProductGroupsProductGroupIdProductCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsProductGroupsProductGroupIdProductCountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsProductGroupsProductGroupIdProductCounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProductGroupsProductGroupIdProductCountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsProductGroupsProductGroupIdProductCountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCatalogsProductGroupsProductGroupIdProductsQueryKey(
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

export function getCatalogsProductGroupsProductGroupIdProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['products']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsProductGroupsProductGroupIdProductsQueryKey>
  >({
    queryKey: getCatalogsProductGroupsProductGroupIdProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs
        .product_groups(params)
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsProductGroupsProductGroupIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProductGroupsProductGroupIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsProductGroupsProductGroupIdProductsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsProductGroupsProductGroupIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.product_groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsProductGroupsProductGroupIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsProductGroupsProductGroupIdProductsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCatalogsProductsGetByProductGroupFiltersMutationKey() {
  return ['catalogs', '/catalogs/products/get_by_product_group_filters', 'POST'] as const
}

export function getPostCatalogsProductsGetByProductGroupFiltersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.products.get_by_product_group_filters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.products.get_by_product_group_filters.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[0]
      options?: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsProductsGetByProductGroupFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.products.get_by_product_group_filters.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsProductsGetByProductGroupFilters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.products.get_by_product_group_filters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.products.get_by_product_group_filters.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[0]
          options?: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsProductsGetByProductGroupFiltersMutationOptions<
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

export function getCatalogsReportsQueryKey(
  options: Parameters<typeof client.catalogs.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/reports', keyArgs] as const
}

export function getCatalogsReportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.get>>['error'], null>,
>(options: Parameters<typeof client.catalogs.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsReportsQueryKey>
  >({
    queryKey: getCatalogsReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsReports<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCatalogsReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalogsReports<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCatalogsReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCatalogsReportsMutationKey() {
  return ['catalogs', '/catalogs/reports', 'POST'] as const
}

export function getPostCatalogsReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.reports.post>[0]
      options?: Parameters<typeof client.catalogs.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsReports<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.reports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.reports.post>[0]
          options?: Parameters<typeof client.catalogs.reports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCatalogsReportsStatsQueryKey(
  options: Parameters<typeof client.catalogs.reports.stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/reports/stats', keyArgs] as const
}

export function getCatalogsReportsStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>['error'], null>,
>(options: Parameters<typeof client.catalogs.reports.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsReportsStatsQueryKey>
  >({
    queryKey: getCatalogsReportsStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.reports.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsReportsStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsReportsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.reports.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCatalogsReportsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalogsReportsStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsReportsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.reports.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCatalogsReportsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCatalogsSupplementalFeedsQueryKey(
  options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/supplemental_feeds', keyArgs] as const
}

export function getCatalogsSupplementalFeedsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsSupplementalFeedsQueryKey>
  >({
    queryKey: getCatalogsSupplementalFeedsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.supplemental_feeds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsSupplementalFeeds<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsSupplementalFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCatalogsSupplementalFeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalogsSupplementalFeeds<
  TData = Extract<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsSupplementalFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCatalogsSupplementalFeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCatalogsSupplementalFeedsMutationKey() {
  return ['catalogs', '/catalogs/supplemental_feeds', 'POST'] as const
}

export function getPostCatalogsSupplementalFeedsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.supplemental_feeds.post>[0]
      options?: Parameters<typeof client.catalogs.supplemental_feeds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsSupplementalFeedsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.supplemental_feeds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsSupplementalFeeds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.supplemental_feeds.post>[0]
          options?: Parameters<typeof client.catalogs.supplemental_feeds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsSupplementalFeedsMutationOptions<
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

export function getCatalogsSupplementalFeedsFeedIdQueryKey(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/supplemental_feeds/{feed_id}', params, keyArgs] as const
}

export function getCatalogsSupplementalFeedsFeedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsSupplementalFeedsFeedIdQueryKey>
  >({
    queryKey: getCatalogsSupplementalFeedsFeedIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs
        .supplemental_feeds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsSupplementalFeedsFeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsSupplementalFeedsFeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsSupplementalFeedsFeedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsSupplementalFeedsFeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsSupplementalFeedsFeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsSupplementalFeedsFeedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCatalogsSupplementalFeedsFeedIdMutationKey() {
  return ['catalogs', '/catalogs/supplemental_feeds/{feed_id}', 'DELETE'] as const
}

export function getDeleteCatalogsSupplementalFeedsFeedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs.supplemental_feeds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCatalogsSupplementalFeedsFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.supplemental_feeds(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCatalogsSupplementalFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCatalogsSupplementalFeedsFeedIdMutationOptions<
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

export function getPatchCatalogsSupplementalFeedsFeedIdMutationKey() {
  return ['catalogs', '/catalogs/supplemental_feeds/{feed_id}', 'PATCH'] as const
}

export function getPatchCatalogsSupplementalFeedsFeedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs.supplemental_feeds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCatalogsSupplementalFeedsFeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.supplemental_feeds(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCatalogsSupplementalFeedsFeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs.supplemental_feeds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCatalogsSupplementalFeedsFeedIdMutationOptions<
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

export function getPatchCatalogsCatalogIdMutationKey() {
  return ['catalogs', '/catalogs/{catalog_id}', 'PATCH'] as const
}

export function getPatchCatalogsCatalogIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCatalogsCatalogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCatalogsCatalogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.catalogs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCatalogsCatalogIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCatalogsCatalogIdAutoLocalizationConfigsMutationKey() {
  return ['catalogs', '/catalogs/{catalog_id}/auto_localization_configs', 'POST'] as const
}

export function getPostCatalogsCatalogIdAutoLocalizationConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.catalogs>['auto_localization_configs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsCatalogIdAutoLocalizationConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        .auto_localization_configs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsCatalogIdAutoLocalizationConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.catalogs>['auto_localization_configs']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.catalogs>['auto_localization_configs']['post']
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
  const mutationDefaults = getPostCatalogsCatalogIdAutoLocalizationConfigsMutationOptions<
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

export function getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryKey(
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

export function getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryKey>
  >({
    queryKey: getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        .auto_localization_configs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdMutationKey() {
  return [
    'catalogs',
    '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}',
    'PUT',
  ] as const
}

export function getPutCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        .auto_localization_configs(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['put']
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
    getPutCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdMutationOptions<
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

export function getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryKey(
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

export function getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.catalogs>['auto_localization_configs']
        >['translations']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.catalogs>['auto_localization_configs']
    >['translations']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryKey
    >
  >({
    queryKey:
      getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        .auto_localization_configs(params2)
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.catalogs>['auto_localization_configs']
        >['translations']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.catalogs>['auto_localization_configs']
      >['translations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.catalogs>['auto_localization_configs']
        >['translations']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.catalogs>['auto_localization_configs']
      >['translations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReviewMutationKey() {
  return [
    'catalogs',
    '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}/translations/review',
    'POST',
  ] as const
}

export function getPostCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReviewMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        .auto_localization_configs(params2)
        .translations.review.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReviewMutationOptions<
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

export function getCatalogsCatalogIdCountryLocaleMappingQueryKey(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/{catalog_id}/country_locale_mapping', params, keyArgs] as const
}

export function getCatalogsCatalogIdCountryLocaleMappingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsCatalogIdCountryLocaleMappingQueryKey>
  >({
    queryKey: getCatalogsCatalogIdCountryLocaleMappingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        .country_locale_mapping.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogIdCountryLocaleMapping<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogIdCountryLocaleMappingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogIdCountryLocaleMappingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogIdCountryLocaleMapping<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogIdCountryLocaleMappingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogIdCountryLocaleMappingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCatalogsCatalogIdCountryLocaleMappingMutationKey() {
  return ['catalogs', '/catalogs/{catalog_id}/country_locale_mapping', 'PUT'] as const
}

export function getPutCatalogsCatalogIdCountryLocaleMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCatalogsCatalogIdCountryLocaleMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        .country_locale_mapping.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCatalogsCatalogIdCountryLocaleMapping<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.catalogs>['country_locale_mapping']['put']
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
  const mutationDefaults = getPutCatalogsCatalogIdCountryLocaleMappingMutationOptions<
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

export function getDeleteCatalogsCatalogIdCountryLocaleMappingMutationKey() {
  return ['catalogs', '/catalogs/{catalog_id}/country_locale_mapping', 'DELETE'] as const
}

export function getDeleteCatalogsCatalogIdCountryLocaleMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCatalogsCatalogIdCountryLocaleMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        .country_locale_mapping.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCatalogsCatalogIdCountryLocaleMapping<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.catalogs>['country_locale_mapping']['delete']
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
  const mutationDefaults = getDeleteCatalogsCatalogIdCountryLocaleMappingMutationOptions<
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

export function getPostCatalogsCatalogIdLocalInventoryItemsBatchMutationKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_inventory_items/batch', 'POST'] as const
}

export function getPostCatalogsCatalogIdLocalInventoryItemsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsCatalogIdLocalInventoryItemsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        .local_inventory_items.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsCatalogIdLocalInventoryItemsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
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
  const mutationDefaults = getPostCatalogsCatalogIdLocalInventoryItemsBatchMutationOptions<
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

export function getPostCatalogsCatalogIdLocalInventoryItemsQueryMutationKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_inventory_items/query', 'POST'] as const
}

export function getPostCatalogsCatalogIdLocalInventoryItemsQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsCatalogIdLocalInventoryItemsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        .local_inventory_items.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsCatalogIdLocalInventoryItemsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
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
  const mutationDefaults = getPostCatalogsCatalogIdLocalInventoryItemsQueryMutationOptions<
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

export function getCatalogsCatalogIdLocalStoresQueryKey(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/{catalog_id}/local_stores', params, keyArgs] as const
}

export function getCatalogsCatalogIdLocalStoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsCatalogIdLocalStoresQueryKey>
  >({
    queryKey: getCatalogsCatalogIdLocalStoresQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        .local_stores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogIdLocalStores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogIdLocalStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogIdLocalStoresQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogIdLocalStores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogIdLocalStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogIdLocalStoresQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCatalogsCatalogIdLocalStoresMutationKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_stores', 'POST'] as const
}

export function getPostCatalogsCatalogIdLocalStoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsCatalogIdLocalStoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs(params).local_stores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsCatalogIdLocalStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsCatalogIdLocalStoresMutationOptions<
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

export function getDeleteCatalogsCatalogIdLocalStoresMutationKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_stores', 'DELETE'] as const
}

export function getDeleteCatalogsCatalogIdLocalStoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[0]
      options: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCatalogsCatalogIdLocalStoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs(params).local_stores.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCatalogsCatalogIdLocalStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[0]
          options: Parameters<ReturnType<typeof client.catalogs>['local_stores']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCatalogsCatalogIdLocalStoresMutationOptions<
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

export function getPatchCatalogsCatalogIdLocalStoresMutationKey() {
  return ['catalogs', '/catalogs/{catalog_id}/local_stores', 'PATCH'] as const
}

export function getPatchCatalogsCatalogIdLocalStoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCatalogsCatalogIdLocalStoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs(params).local_stores.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCatalogsCatalogIdLocalStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCatalogsCatalogIdLocalStoresMutationOptions<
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

export function getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryKey(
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

export function getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryKey>
  >({
    queryKey: getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        .supplemental_items.batch(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogIdSupplementalItemsBatchBatchId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogIdSupplementalItemsBatchBatchId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCollaborativeCatalogsMutationKey() {
  return ['collaborative_catalogs', '/collaborative_catalogs', 'POST'] as const
}

export function getPostCollaborativeCatalogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborative_catalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.collaborative_catalogs.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.collaborative_catalogs.post>[0]
      options?: Parameters<typeof client.collaborative_catalogs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollaborativeCatalogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collaborative_catalogs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollaborativeCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborative_catalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.collaborative_catalogs.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.collaborative_catalogs.post>[0]
          options?: Parameters<typeof client.collaborative_catalogs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollaborativeCatalogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntegrationsQueryKey(options?: Parameters<typeof client.integrations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations', keyArgs] as const
}

export function getIntegrationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsQueryKey>
  >({
    queryKey: getIntegrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIntegrationsCommerceMutationKey() {
  return ['integrations', '/integrations/commerce', 'POST'] as const
}

export function getPostIntegrationsCommerceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.commerce.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.commerce.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.commerce.post>[0]
      options?: Parameters<typeof client.integrations.commerce.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsCommerceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.commerce.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegrationsCommerce<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.commerce.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.integrations.commerce.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.integrations.commerce.post>[0]
          options?: Parameters<typeof client.integrations.commerce.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntegrationsCommerceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntegrationsCommerceExternalBusinessIdQueryKey(
  params: Parameters<typeof client.integrations.commerce>[0],
) {
  return ['integrations', '/integrations/commerce/{external_business_id}', params] as const
}

export function getIntegrationsCommerceExternalBusinessIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.commerce>[0],
  options?: Parameters<ReturnType<typeof client.integrations.commerce>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsCommerceExternalBusinessIdQueryKey>
  >({
    queryKey: getIntegrationsCommerceExternalBusinessIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations
        .commerce(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsCommerceExternalBusinessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.commerce>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsCommerceExternalBusinessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations.commerce>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsCommerceExternalBusinessIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsCommerceExternalBusinessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.commerce>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsCommerceExternalBusinessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations.commerce>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsCommerceExternalBusinessIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIntegrationsCommerceExternalBusinessIdMutationKey() {
  return ['integrations', '/integrations/commerce/{external_business_id}', 'DELETE'] as const
}

export function getDeleteIntegrationsCommerceExternalBusinessIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations.commerce>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationsCommerceExternalBusinessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.commerce(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIntegrationsCommerceExternalBusinessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations.commerce>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.integrations.commerce>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIntegrationsCommerceExternalBusinessIdMutationOptions<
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

export function getPatchIntegrationsCommerceExternalBusinessIdMutationKey() {
  return ['integrations', '/integrations/commerce/{external_business_id}', 'PATCH'] as const
}

export function getPatchIntegrationsCommerceExternalBusinessIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.integrations.commerce>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIntegrationsCommerceExternalBusinessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.commerce(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIntegrationsCommerceExternalBusinessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.integrations.commerce>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.integrations.commerce>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIntegrationsCommerceExternalBusinessIdMutationOptions<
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

export function getPostIntegrationsLogsMutationKey() {
  return ['integrations', '/integrations/logs', 'POST'] as const
}

export function getPostIntegrationsLogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.logs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.logs.post>[0]
      options?: Parameters<typeof client.integrations.logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegrationsLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.logs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.integrations.logs.post>[0]
          options?: Parameters<typeof client.integrations.logs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntegrationsLogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntegrationsIdQueryKey(params: Parameters<typeof client.integrations>[0]) {
  return ['integrations', '/integrations/{id}', params] as const
}

export function getIntegrationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsIdQueryKey>
  >({
    queryKey: getIntegrationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMediaQueryKey(options?: Parameters<typeof client.media.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media', '/media', keyArgs] as const
}

export function getMediaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(options?: Parameters<typeof client.media.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMediaQueryKey>
  >({
    queryKey: getMediaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.media.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMediaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMediaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMediaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMediaMutationKey() {
  return ['media', '/media', 'POST'] as const
}

export function getPostMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.media.post>[0]
      options?: Parameters<typeof client.media.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.media.post>[0]
          options?: Parameters<typeof client.media.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMediaMediaIdQueryKey(params: Parameters<typeof client.media>[0]) {
  return ['media', '/media/{media_id}', params] as const
}

export function getMediaMediaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: Parameters<ReturnType<typeof client.media>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMediaMediaIdQueryKey>
  >({
    queryKey: getMediaMediaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .media(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaMediaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMediaMediaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMediaMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaMediaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMediaMediaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMediaLibraryBusinessesBusinessIdAssetsQueryKey(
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

export function getMediaLibraryBusinessesBusinessIdAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaLibraryBusinessesBusinessIdAssetsQueryKey>
  >({
    queryKey: getMediaLibraryBusinessesBusinessIdAssetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.media_library
        .businesses(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaLibraryBusinessesBusinessIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaLibraryBusinessesBusinessIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaLibraryBusinessesBusinessIdAssetsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaLibraryBusinessesBusinessIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaLibraryBusinessesBusinessIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaLibraryBusinessesBusinessIdAssetsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMediaLibraryBusinessesBusinessIdAssetsMutationKey() {
  return ['media_library', '/media_library/businesses/{business_id}/assets', 'POST'] as const
}

export function getPostMediaLibraryBusinessesBusinessIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.media_library.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaLibraryBusinessesBusinessIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media_library
        .businesses(params)
        .assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMediaLibraryBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.media_library.businesses>['assets']['post']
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
  const mutationDefaults = getPostMediaLibraryBusinessesBusinessIdAssetsMutationOptions<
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

export function getDeleteMediaLibraryBusinessesBusinessIdAssetsMutationKey() {
  return ['media_library', '/media_library/businesses/{business_id}/assets', 'DELETE'] as const
}

export function getDeleteMediaLibraryBusinessesBusinessIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.media_library.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['delete']>[0]
      options: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMediaLibraryBusinessesBusinessIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media_library
        .businesses(params)
        .assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMediaLibraryBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.media_library.businesses>['assets']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.media_library.businesses>['assets']['delete']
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
  const mutationDefaults = getDeleteMediaLibraryBusinessesBusinessIdAssetsMutationOptions<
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

export function getPatchMediaLibraryBusinessesBusinessIdAssetsMutationKey() {
  return ['media_library', '/media_library/businesses/{business_id}/assets', 'PATCH'] as const
}

export function getPatchMediaLibraryBusinessesBusinessIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.media_library.businesses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMediaLibraryBusinessesBusinessIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media_library
        .businesses(params)
        .assets.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMediaLibraryBusinessesBusinessIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.media_library.businesses>['assets']['patch']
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
  const mutationDefaults = getPatchMediaLibraryBusinessesBusinessIdAssetsMutationOptions<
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

export function getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryKey(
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

export function getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.media_library.businesses>[0],
  params2: Parameters<ReturnType<typeof client.media_library.businesses>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryKey>
  >({
    queryKey: getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.media_library
        .businesses(params)
        .assets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaLibraryBusinessesBusinessIdAssetsAssetId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaLibraryBusinessesBusinessIdAssetsAssetId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantMerchantIdStatusQueryKey(params: Parameters<typeof client.merchant>[0]) {
  return ['merchant', '/merchant/{merchant_id}/status', params] as const
}

export function getMerchantMerchantIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchant>[0],
  options?: Parameters<ReturnType<typeof client.merchant>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantMerchantIdStatusQueryKey>
  >({
    queryKey: getMerchantMerchantIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchant(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantMerchantIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchant>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantMerchantIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchant>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantMerchantIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantMerchantIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchant>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantMerchantIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchant>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantMerchantIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNotificationsMutationKey() {
  return ['notifications', '/notifications', 'POST'] as const
}

export function getPostNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.post>[0]
      options?: Parameters<typeof client.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.notifications.post>[0]
          options?: Parameters<typeof client.notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthConversionTokenMutationKey() {
  return ['oauth', '/oauth/conversion_token', 'POST'] as const
}

export function getPostOauthConversionTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.conversion_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth.conversion_token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.conversion_token.post>[0]
      options?: Parameters<typeof client.oauth.conversion_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthConversionTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.conversion_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthConversionToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.conversion_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth.conversion_token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.oauth.conversion_token.post>[0]
          options?: Parameters<typeof client.oauth.conversion_token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthConversionTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthTokenMutationKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function getPostOauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.token.post>[0]
          options?: Parameters<typeof client.oauth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthTokenRevokeMutationKey() {
  return ['oauth', '/oauth/token/revoke', 'POST'] as const
}

export function getPostOauthTokenRevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.token.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.token.revoke.post>[0]
      options?: Parameters<typeof client.oauth.token.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.token.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthTokenRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth.token.revoke.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.token.revoke.post>[0]
          options?: Parameters<typeof client.oauth.token.revoke.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthTokenRevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOverlayAssignmentRulesQueryKey() {
  return ['overlay_assignment_rules', '/overlay_assignment_rules'] as const
}

export function getOverlayAssignmentRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>['error'], null>,
>(options?: Parameters<typeof client.overlay_assignment_rules.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOverlayAssignmentRulesQueryKey>
  >({
    queryKey: getOverlayAssignmentRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.overlay_assignment_rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOverlayAssignmentRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOverlayAssignmentRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.overlay_assignment_rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOverlayAssignmentRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOverlayAssignmentRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOverlayAssignmentRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.overlay_assignment_rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOverlayAssignmentRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOverlayAssignmentRulesMutationKey() {
  return ['overlay_assignment_rules', '/overlay_assignment_rules', 'POST'] as const
}

export function getPostOverlayAssignmentRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.overlay_assignment_rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.overlay_assignment_rules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.overlay_assignment_rules.post>[0]
      options?: Parameters<typeof client.overlay_assignment_rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOverlayAssignmentRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.overlay_assignment_rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOverlayAssignmentRules<
  TError = Exclude<Awaited<ReturnType<typeof client.overlay_assignment_rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.overlay_assignment_rules.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.overlay_assignment_rules.post>[0]
          options?: Parameters<typeof client.overlay_assignment_rules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOverlayAssignmentRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOverlayAssignmentRulesIdQueryKey(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
) {
  return ['overlay_assignment_rules', '/overlay_assignment_rules/{id}', params] as const
}

export function getOverlayAssignmentRulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
  options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOverlayAssignmentRulesIdQueryKey>
  >({
    queryKey: getOverlayAssignmentRulesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .overlay_assignment_rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOverlayAssignmentRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOverlayAssignmentRulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOverlayAssignmentRulesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOverlayAssignmentRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOverlayAssignmentRulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOverlayAssignmentRulesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOverlayAssignmentRulesIdMutationKey() {
  return ['overlay_assignment_rules', '/overlay_assignment_rules/{id}', 'DELETE'] as const
}

export function getDeleteOverlayAssignmentRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.overlay_assignment_rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOverlayAssignmentRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.overlay_assignment_rules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOverlayAssignmentRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOverlayAssignmentRulesIdMutationOptions<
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

export function getPatchOverlayAssignmentRulesIdMutationKey() {
  return ['overlay_assignment_rules', '/overlay_assignment_rules/{id}', 'PATCH'] as const
}

export function getPatchOverlayAssignmentRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.overlay_assignment_rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOverlayAssignmentRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.overlay_assignment_rules(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOverlayAssignmentRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.overlay_assignment_rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOverlayAssignmentRulesIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOverlaysQueryKey(options?: Parameters<typeof client.overlays.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['overlays', '/overlays', keyArgs] as const
}

export function getOverlaysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.overlays.get>>['error'], null>,
>(options?: Parameters<typeof client.overlays.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOverlaysQueryKey>
  >({
    queryKey: getOverlaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.overlays.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOverlays<
  TData = Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.overlays.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOverlaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.overlays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOverlaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOverlays<
  TData = Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.overlays.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOverlaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.overlays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOverlaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOverlaysMutationKey() {
  return ['overlays', '/overlays', 'POST'] as const
}

export function getPostOverlaysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.overlays.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.overlays.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.overlays.post>[0]
      options?: Parameters<typeof client.overlays.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOverlaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.overlays.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOverlays<
  TError = Exclude<Awaited<ReturnType<typeof client.overlays.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.overlays.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.overlays.post>[0]
          options?: Parameters<typeof client.overlays.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOverlaysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOverlaysIdQueryKey(params: Parameters<typeof client.overlays>[0]) {
  return ['overlays', '/overlays/{id}', params] as const
}

export function getOverlaysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.overlays>[0],
  options?: Parameters<ReturnType<typeof client.overlays>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOverlaysIdQueryKey>
  >({
    queryKey: getOverlaysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .overlays(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOverlaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.overlays>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOverlaysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.overlays>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOverlaysIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOverlaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.overlays>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOverlaysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.overlays>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOverlaysIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteOverlaysIdMutationKey() {
  return ['overlays', '/overlays/{id}', 'DELETE'] as const
}

export function getDeleteOverlaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlays>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.overlays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.overlays>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.overlays>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.overlays>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOverlaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.overlays(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOverlaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.overlays>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.overlays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.overlays>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.overlays>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.overlays>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOverlaysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOverlaysIdMutationKey() {
  return ['overlays', '/overlays/{id}', 'PATCH'] as const
}

export function getPatchOverlaysIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.overlays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.overlays>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.overlays>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.overlays>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOverlaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.overlays(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOverlaysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.overlays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.overlays>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.overlays>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.overlays>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOverlaysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPinsQueryKey(options?: Parameters<typeof client.pins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins', keyArgs] as const
}

export function getPinsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pins.get>>['error'], null>,
>(options?: Parameters<typeof client.pins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPinsQueryKey>
  >({
    queryKey: getPinsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePins<
  TData = Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPinsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePins<
  TData = Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPinsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPinsMutationKey() {
  return ['pins', '/pins', 'POST'] as const
}

export function getPostPinsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pins.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pins.post>[0]
      options?: Parameters<typeof client.pins.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPins<
  TError = Exclude<Awaited<ReturnType<typeof client.pins.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pins.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pins.post>[0]
          options?: Parameters<typeof client.pins.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPinsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPinsAnalyticsQueryKey(options: Parameters<typeof client.pins.analytics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/analytics', keyArgs] as const
}

export function getPinsAnalyticsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pins.analytics.get>>['error'], null>,
>(options: Parameters<typeof client.pins.analytics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPinsAnalyticsQueryKey>
  >({
    queryKey: getPinsAnalyticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pins.analytics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePinsAnalytics<
  TData = Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pins.analytics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPinsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pins.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPinsAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePinsAnalytics<
  TData = Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pins.analytics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPinsAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pins.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPinsAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPinsPinIdQueryKey(
  params: Parameters<typeof client.pins>[0],
  options?: Parameters<ReturnType<typeof client.pins>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/{pin_id}', params, keyArgs] as const
}

export function getPinsPinIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pins>[0],
  options?: Parameters<ReturnType<typeof client.pins>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPinsPinIdQueryKey>
  >({
    queryKey: getPinsPinIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePinsPinId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPinsPinIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPinsPinIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePinsPinId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPinsPinIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPinsPinIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePinsPinIdMutationKey() {
  return ['pins', '/pins/{pin_id}', 'DELETE'] as const
}

export function getDeletePinsPinIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pins>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pins>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pins>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.pins>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePinsPinIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pins(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePinsPinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pins>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.pins>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePinsPinIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPinsPinIdMutationKey() {
  return ['pins', '/pins/{pin_id}', 'PATCH'] as const
}

export function getPatchPinsPinIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pins>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pins>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pins>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.pins>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPinsPinIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pins(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPinsPinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pins>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.pins>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPinsPinIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPinsPinIdAnalyticsQueryKey(
  params: Parameters<typeof client.pins>[0],
  options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/{pin_id}/analytics', params, keyArgs] as const
}

export function getPinsPinIdAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPinsPinIdAnalyticsQueryKey>
  >({
    queryKey: getPinsPinIdAnalyticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pins(params)
        .analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePinsPinIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPinsPinIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPinsPinIdAnalyticsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePinsPinIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPinsPinIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPinsPinIdAnalyticsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPinsPinIdProductTagsQueryKey(
  params: Parameters<typeof client.pins>[0],
  options?: Parameters<ReturnType<typeof client.pins>['product_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/{pin_id}/product_tags', params, keyArgs] as const
}

export function getPinsPinIdProductTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options?: Parameters<ReturnType<typeof client.pins>['product_tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPinsPinIdProductTagsQueryKey>
  >({
    queryKey: getPinsPinIdProductTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pins(params)
        .product_tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePinsPinIdProductTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPinsPinIdProductTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pins>['product_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPinsPinIdProductTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePinsPinIdProductTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPinsPinIdProductTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pins>['product_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPinsPinIdProductTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPinsPinIdProductTagsMutationKey() {
  return ['pins', '/pins/{pin_id}/product_tags', 'POST'] as const
}

export function getPostPinsPinIdProductTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsPinIdProductTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pins(params).product_tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPinsPinIdProductTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.pins>['product_tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPinsPinIdProductTagsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPinsPinIdProductTagsBulkDeleteMutationKey() {
  return ['pins', '/pins/{pin_id}/product_tags/bulk-delete', 'POST'] as const
}

export function getPostPinsPinIdProductTagsBulkDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsPinIdProductTagsBulkDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .pins(params)
        .product_tags['bulk-delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPinsPinIdProductTagsBulkDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']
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
  const mutationDefaults = getPostPinsPinIdProductTagsBulkDeleteMutationOptions<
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

export function getPostPinsPinIdSaveMutationKey() {
  return ['pins', '/pins/{pin_id}/save', 'POST'] as const
}

export function getPostPinsPinIdSaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pins>['save']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.pins>['save']['post']>[0]
      options?: Parameters<ReturnType<typeof client.pins>['save']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsPinIdSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pins(params).save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPinsPinIdSave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pins>['save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pins>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pins>['save']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.pins>['save']['post']>[0]
          options?: Parameters<ReturnType<typeof client.pins>['save']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPinsPinIdSaveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourcesAdAccountCountriesQueryKey() {
  return ['resources', '/resources/ad_account_countries'] as const
}

export function getResourcesAdAccountCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.resources.ad_account_countries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesAdAccountCountriesQueryKey>
  >({
    queryKey: getResourcesAdAccountCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.ad_account_countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesAdAccountCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesAdAccountCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.ad_account_countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesAdAccountCountriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesAdAccountCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesAdAccountCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.ad_account_countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesAdAccountCountriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesDeliveryMetricsQueryKey(
  options?: Parameters<typeof client.resources.delivery_metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/delivery_metrics', keyArgs] as const
}

export function getResourcesDeliveryMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.resources.delivery_metrics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesDeliveryMetricsQueryKey>
  >({
    queryKey: getResourcesDeliveryMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.delivery_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesDeliveryMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesDeliveryMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.delivery_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesDeliveryMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesDeliveryMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesDeliveryMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.delivery_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesDeliveryMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesLeadFormQuestionsQueryKey() {
  return ['resources', '/resources/lead_form_questions'] as const
}

export function getResourcesLeadFormQuestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.resources.lead_form_questions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesLeadFormQuestionsQueryKey>
  >({
    queryKey: getResourcesLeadFormQuestionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.lead_form_questions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesLeadFormQuestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesLeadFormQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.lead_form_questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesLeadFormQuestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesLeadFormQuestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesLeadFormQuestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.lead_form_questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesLeadFormQuestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesMetricsReadyStateQueryKey(
  options: Parameters<typeof client.resources.metrics_ready_state.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/metrics_ready_state', keyArgs] as const
}

export function getResourcesMetricsReadyStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.resources.metrics_ready_state.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesMetricsReadyStateQueryKey>
  >({
    queryKey: getResourcesMetricsReadyStateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.metrics_ready_state.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesMetricsReadyState<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMetricsReadyStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.metrics_ready_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getResourcesMetricsReadyStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesMetricsReadyState<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMetricsReadyStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.metrics_ready_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getResourcesMetricsReadyStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesTargetingInterestsInterestIdQueryKey(
  params: Parameters<typeof client.resources.targeting.interests>[0],
) {
  return ['resources', '/resources/targeting/interests/{interest_id}', params] as const
}

export function getResourcesTargetingInterestsInterestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting.interests>[0],
  options?: Parameters<ReturnType<typeof client.resources.targeting.interests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesTargetingInterestsInterestIdQueryKey>
  >({
    queryKey: getResourcesTargetingInterestsInterestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.targeting
        .interests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesTargetingInterestsInterestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting.interests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesTargetingInterestsInterestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.targeting.interests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesTargetingInterestsInterestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesTargetingInterestsInterestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting.interests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesTargetingInterestsInterestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.targeting.interests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesTargetingInterestsInterestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesTargetingTargetingTypeQueryKey(
  params: Parameters<typeof client.resources.targeting>[0],
  options?: Parameters<ReturnType<typeof client.resources.targeting>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/targeting/{targeting_type}', params, keyArgs] as const
}

export function getResourcesTargetingTargetingTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting>[0],
  options?: Parameters<ReturnType<typeof client.resources.targeting>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesTargetingTargetingTypeQueryKey>
  >({
    queryKey: getResourcesTargetingTargetingTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources
        .targeting(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesTargetingTargetingType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesTargetingTargetingTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.targeting>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesTargetingTargetingTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesTargetingTargetingType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.targeting>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesTargetingTargetingTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.targeting>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesTargetingTargetingTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSearchBoardsQueryKey(options?: Parameters<typeof client.search.boards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/boards', keyArgs] as const
}

export function getSearchBoardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.boards.get>>['error'], null>,
>(options?: Parameters<typeof client.search.boards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchBoardsQueryKey>
  >({
    queryKey: getSearchBoardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.boards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchBoards<
  TData = Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.boards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSearchBoardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchBoards<
  TData = Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.boards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSearchBoardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchPartnerPinsQueryKey(
  options: Parameters<typeof client.search.partner.pins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/partner/pins', keyArgs] as const
}

export function getSearchPartnerPinsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.partner.pins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.partner.pins.get>>['error'], null>,
>(options: Parameters<typeof client.search.partner.pins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.partner.pins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchPartnerPinsQueryKey>
  >({
    queryKey: getSearchPartnerPinsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.partner.pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchPartnerPins<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.partner.pins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.partner.pins.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.search.partner.pins.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchPartnerPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.partner.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchPartnerPinsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchPartnerPins<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.partner.pins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.partner.pins.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.search.partner.pins.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchPartnerPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.partner.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchPartnerPinsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchPinsQueryKey(options: Parameters<typeof client.search.pins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/pins', keyArgs] as const
}

export function getSearchPinsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.pins.get>>['error'], null>,
>(options: Parameters<typeof client.search.pins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchPinsQueryKey>
  >({
    queryKey: getSearchPinsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchPins<
  TData = Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.pins.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchPinsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchPins<
  TData = Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.pins.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchPinsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTermsRelatedQueryKey(options: Parameters<typeof client.terms.related.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms', '/terms/related', keyArgs] as const
}

export function getTermsRelatedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms.related.get>>['error'], null>,
>(options: Parameters<typeof client.terms.related.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTermsRelatedQueryKey>
  >({
    queryKey: getTermsRelatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.terms.related.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTermsRelated<
  TData = Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms.related.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTermsRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.terms.related.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTermsRelatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTermsRelated<
  TData = Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms.related.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTermsRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.terms.related.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTermsRelatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTermsSuggestedQueryKey(
  options: Parameters<typeof client.terms.suggested.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms', '/terms/suggested', keyArgs] as const
}

export function getTermsSuggestedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms.suggested.get>>['error'], null>,
>(options: Parameters<typeof client.terms.suggested.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTermsSuggestedQueryKey>
  >({
    queryKey: getTermsSuggestedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.terms.suggested.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTermsSuggested<
  TData = Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms.suggested.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTermsSuggestedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.terms.suggested.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTermsSuggestedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTermsSuggested<
  TData = Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms.suggested.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTermsSuggestedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.terms.suggested.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTermsSuggestedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrendsEditorialArticlesQueryKey(
  options: Parameters<typeof client.trends.editorial_articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/editorial_articles', keyArgs] as const
}

export function getTrendsEditorialArticlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trends.editorial_articles.get>>['error'], null>,
>(options: Parameters<typeof client.trends.editorial_articles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrendsEditorialArticlesQueryKey>
  >({
    queryKey: getTrendsEditorialArticlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trends.editorial_articles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrendsEditorialArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trends.editorial_articles.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsEditorialArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.editorial_articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrendsEditorialArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrendsEditorialArticles<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trends.editorial_articles.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsEditorialArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.editorial_articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrendsEditorialArticlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrendsKeywordsRegionTopTrendTypeQueryKey(
  params: Parameters<typeof client.trends.keywords>[0],
  params2: Parameters<ReturnType<typeof client.trends.keywords>['top']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/keywords/{region}/top/{trend_type}', params, params2, keyArgs] as const
}

export function getTrendsKeywordsRegionTopTrendTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.trends.keywords>[0],
  params2: Parameters<ReturnType<typeof client.trends.keywords>['top']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrendsKeywordsRegionTopTrendTypeQueryKey>
  >({
    queryKey: getTrendsKeywordsRegionTopTrendTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trends
        .keywords(params)
        .top(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTrendsKeywordsRegionTopTrendType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsKeywordsRegionTopTrendTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrendsKeywordsRegionTopTrendTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrendsKeywordsRegionTopTrendType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsKeywordsRegionTopTrendTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrendsKeywordsRegionTopTrendTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTrendsProductCategoriesDetailsQueryKey(
  options: Parameters<typeof client.trends.product_categories.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/product_categories/details', keyArgs] as const
}

export function getTrendsProductCategoriesDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.details.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.trends.product_categories.details.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrendsProductCategoriesDetailsQueryKey>
  >({
    queryKey: getTrendsProductCategoriesDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trends.product_categories.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrendsProductCategoriesDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.details.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsProductCategoriesDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.product_categories.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTrendsProductCategoriesDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrendsProductCategoriesDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.details.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsProductCategoriesDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.product_categories.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTrendsProductCategoriesDetailsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTrendsProductCategoriesTrendingQueryKey(
  options: Parameters<typeof client.trends.product_categories.trending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/product_categories/trending', keyArgs] as const
}

export function getTrendsProductCategoriesTrendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.trends.product_categories.trending.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrendsProductCategoriesTrendingQueryKey>
  >({
    queryKey: getTrendsProductCategoriesTrendingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trends.product_categories.trending.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrendsProductCategoriesTrending<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsProductCategoriesTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.product_categories.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getTrendsProductCategoriesTrendingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrendsProductCategoriesTrending<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsProductCategoriesTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.product_categories.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTrendsProductCategoriesTrendingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTrendsTopicsFeaturedQueryKey(
  options: Parameters<typeof client.trends.topics.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/topics/featured', keyArgs] as const
}

export function getTrendsTopicsFeaturedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.topics.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trends.topics.featured.get>>['error'], null>,
>(options: Parameters<typeof client.trends.topics.featured.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.trends.topics.featured.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrendsTopicsFeaturedQueryKey>
  >({
    queryKey: getTrendsTopicsFeaturedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trends.topics.featured.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrendsTopicsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.topics.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trends.topics.featured.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trends.topics.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsTopicsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.topics.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrendsTopicsFeaturedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrendsTopicsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.trends.topics.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trends.topics.featured.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trends.topics.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendsTopicsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.topics.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrendsTopicsFeaturedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserAccountQueryKey(options?: Parameters<typeof client.user_account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account', keyArgs] as const
}

export function getUserAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.get>>['error'], null>,
>(options?: Parameters<typeof client.user_account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountQueryKey>
  >({
    queryKey: getUserAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccount<
  TData = Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccount<
  TData = Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserAccountAnalyticsQueryKey(
  options: Parameters<typeof client.user_account.analytics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/analytics', keyArgs] as const
}

export function getUserAccountAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.analytics.get>>['error'], null>,
>(options: Parameters<typeof client.user_account.analytics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_account.analytics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountAnalyticsQueryKey>
  >({
    queryKey: getUserAccountAnalyticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.analytics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountAnalytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.analytics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.analytics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user_account.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUserAccountAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccountAnalytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.analytics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.analytics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user_account.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUserAccountAnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserAccountAnalyticsTopPinsQueryKey(
  options: Parameters<typeof client.user_account.analytics.top_pins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/analytics/top_pins', keyArgs] as const
}

export function getUserAccountAnalyticsTopPinsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.user_account.analytics.top_pins.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountAnalyticsTopPinsQueryKey>
  >({
    queryKey: getUserAccountAnalyticsTopPinsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.analytics.top_pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountAnalyticsTopPins<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountAnalyticsTopPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user_account.analytics.top_pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUserAccountAnalyticsTopPinsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserAccountAnalyticsTopPins<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountAnalyticsTopPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user_account.analytics.top_pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUserAccountAnalyticsTopPinsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserAccountAnalyticsTopVideoPinsQueryKey(
  options: Parameters<typeof client.user_account.analytics.top_video_pins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/analytics/top_video_pins', keyArgs] as const
}

export function getUserAccountAnalyticsTopVideoPinsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.user_account.analytics.top_video_pins.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountAnalyticsTopVideoPinsQueryKey>
  >({
    queryKey: getUserAccountAnalyticsTopVideoPinsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.analytics.top_video_pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountAnalyticsTopVideoPins<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountAnalyticsTopVideoPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user_account.analytics.top_video_pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUserAccountAnalyticsTopVideoPinsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserAccountAnalyticsTopVideoPins<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountAnalyticsTopVideoPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user_account.analytics.top_video_pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUserAccountAnalyticsTopVideoPinsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserAccountBusinessesQueryKey() {
  return ['user_account', '/user_account/businesses'] as const
}

export function getUserAccountBusinessesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.businesses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.businesses.get>>['error'], null>,
>(options?: Parameters<typeof client.user_account.businesses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user_account.businesses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountBusinessesQueryKey>
  >({
    queryKey: getUserAccountBusinessesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.businesses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountBusinesses<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.businesses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.businesses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.businesses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountBusinessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.businesses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserAccountBusinessesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccountBusinesses<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.businesses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.businesses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.businesses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountBusinessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.businesses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserAccountBusinessesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserAccountFollowersQueryKey(
  options?: Parameters<typeof client.user_account.followers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/followers', keyArgs] as const
}

export function getUserAccountFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.followers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.followers.get>>['error'], null>,
>(options?: Parameters<typeof client.user_account.followers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_account.followers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountFollowersQueryKey>
  >({
    queryKey: getUserAccountFollowersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.followers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountFollowers<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.followers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.followers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.followers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.followers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserAccountFollowersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccountFollowers<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.followers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.followers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.followers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.followers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserAccountFollowersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserAccountFollowingQueryKey(
  options?: Parameters<typeof client.user_account.following.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/following', keyArgs] as const
}

export function getUserAccountFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.following.get>>['error'], null>,
>(options?: Parameters<typeof client.user_account.following.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_account.following.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountFollowingQueryKey>
  >({
    queryKey: getUserAccountFollowingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.following.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountFollowing<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.following.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.following.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.following.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserAccountFollowingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccountFollowing<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.following.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.following.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.following.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserAccountFollowingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserAccountFollowingBoardsQueryKey(
  options?: Parameters<typeof client.user_account.following.boards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/following/boards', keyArgs] as const
}

export function getUserAccountFollowingBoardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.following.boards.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.user_account.following.boards.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountFollowingBoardsQueryKey>
  >({
    queryKey: getUserAccountFollowingBoardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.following.boards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountFollowingBoards<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.following.boards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountFollowingBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.following.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserAccountFollowingBoardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccountFollowingBoards<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.following.boards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountFollowingBoardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.following.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserAccountFollowingBoardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserAccountFollowingUsernameMutationKey() {
  return ['user_account', '/user_account/following/{username}', 'POST'] as const
}

export function getPostUserAccountFollowingUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_account.following>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_account.following>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_account.following>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user_account.following>['post']>[0]
      options?: Parameters<ReturnType<typeof client.user_account.following>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserAccountFollowingUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_account.following(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserAccountFollowingUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_account.following>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_account.following>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_account.following>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user_account.following>['post']>[0]
          options?: Parameters<ReturnType<typeof client.user_account.following>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserAccountFollowingUsernameMutationOptions<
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

export function getUserAccountWebsitesQueryKey(
  options?: Parameters<typeof client.user_account.websites.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/websites', keyArgs] as const
}

export function getUserAccountWebsitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.websites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.get>>['error'], null>,
>(options?: Parameters<typeof client.user_account.websites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_account.websites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountWebsitesQueryKey>
  >({
    queryKey: getUserAccountWebsitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.websites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountWebsites<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.websites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.websites.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountWebsitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.websites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserAccountWebsitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccountWebsites<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.websites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.websites.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountWebsitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.websites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserAccountWebsitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserAccountWebsitesMutationKey() {
  return ['user_account', '/user_account/websites', 'POST'] as const
}

export function getPostUserAccountWebsitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user_account.websites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user_account.websites.post>[0]
      options?: Parameters<typeof client.user_account.websites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserAccountWebsitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_account.websites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserAccountWebsites<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.websites.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user_account.websites.post>[0]
          options?: Parameters<typeof client.user_account.websites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserAccountWebsitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUserAccountWebsitesMutationKey() {
  return ['user_account', '/user_account/websites', 'DELETE'] as const
}

export function getDeleteUserAccountWebsitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user_account.websites.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.user_account.websites.delete>[0]
      options: Parameters<typeof client.user_account.websites.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserAccountWebsitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_account.websites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserAccountWebsites<
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.websites.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.websites.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.user_account.websites.delete>[0]
          options: Parameters<typeof client.user_account.websites.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserAccountWebsitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserAccountWebsitesVerificationQueryKey(
  options?: Parameters<typeof client.user_account.websites.verification.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/websites/verification', keyArgs] as const
}

export function getUserAccountWebsitesVerificationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.websites.verification.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.user_account.websites.verification.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccountWebsitesVerificationQueryKey>
  >({
    queryKey: getUserAccountWebsitesVerificationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_account.websites.verification.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccountWebsitesVerification<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.websites.verification.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountWebsitesVerificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.websites.verification.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserAccountWebsitesVerificationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserAccountWebsitesVerification<
  TData = Extract<
    Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_account.websites.verification.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccountWebsitesVerificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.websites.verification.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserAccountWebsitesVerificationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUsernameInterestsFollowQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['interests']['follow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/interests/follow', params, keyArgs] as const
}

export function getUsersUsernameInterestsFollowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['interests']['follow']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUsernameInterestsFollowQueryKey>
  >({
    queryKey: getUsersUsernameInterestsFollowQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .interests.follow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUsernameInterestsFollow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUsernameInterestsFollowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['interests']['follow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUsernameInterestsFollowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUsernameInterestsFollow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUsernameInterestsFollowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['interests']['follow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUsernameInterestsFollowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
