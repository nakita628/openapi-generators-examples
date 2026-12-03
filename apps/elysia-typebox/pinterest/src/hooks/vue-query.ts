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

export function getAdAccountsQueryOptions(options?: Parameters<typeof client.ad_accounts.get>[0]) {
  return {
    queryKey: getAdAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ad_accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad_accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ad_accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getAdAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ad_accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ad_accounts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ad_accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ad_accounts.post>[0]
            options?: Parameters<typeof client.ad_accounts.post>[1]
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

export function getAdAccountsEntityHistoryQueryOptions(
  options: Parameters<typeof client.ad_accounts.entity_history.get>[0],
) {
  return {
    queryKey: getAdAccountsEntityHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ad_accounts.entity_history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ad_accounts.entity_history.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsEntityHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ad_accounts.entity_history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdAccountsEntityHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ad_accounts.entity_history.get({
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

export function getAdAccountsAdAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}', toValue(params)] as const
}

export function getAdAccountsAdAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAbTestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ab_tests', toValue(params), keyArgs] as const
}

export function getAdAccountsAdAccountIdAbTestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAbTestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ab_tests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAbTestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAbTestsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ab_tests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client.ad_accounts(toValue(params)).ab_tests.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ab_tests.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ab_tests/{ab_test_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdAbTestsAbTestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAbTestsAbTestIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ab_tests(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ab_tests']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ab_tests']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAbTestsAbTestIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAbTestsAbTestIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ab_tests(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAdGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdGroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAdGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ad_groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAdGroupsAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAdGroupsAnalyticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']['analytics']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAdGroupsAnalyticsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ad_groups.analytics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/targeting_analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups.targeting_analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['ad_groups']['targeting_analytics']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ad_groups.targeting_analytics.get({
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

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAdGroupsAdGroupIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ad_groups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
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
        .ad_accounts(toValue(params))
        .ad_groups(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.ad_accounts>['ad_groups']
              >['dynamic_titles']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['ad_groups']
              >['dynamic_titles']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles/csv',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['dynamic_titles']['csv']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups(toValue(params2))
        .dynamic_titles.csv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ad_groups(toValue(params2))
          .dynamic_titles.csv.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.ad_accounts>['ad_groups']
    >['dynamic_titles']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups(toValue(params2))
        .dynamic_titles.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ad_groups(toValue(params2))
          .dynamic_titles.status.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles/uploads',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.ad_accounts>['ad_groups']
    >['dynamic_titles']['uploads']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups(toValue(params2))
        .dynamic_titles.uploads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ad_groups(toValue(params2))
          .dynamic_titles.uploads.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/publisher_blocklists',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['ad_groups']>['publisher_blocklists']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_groups(toValue(params2))
        .publisher_blocklists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ad_groups(toValue(params2))
          .publisher_blocklists.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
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
        .ad_accounts(toValue(params))
        .ad_groups(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ad_groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ad_previews.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ads', toValue(params), keyArgs] as const
}

export function getAdAccountsAdAccountIdAdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ads']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ads.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client.ad_accounts(toValue(params)).ads.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client.ad_accounts(toValue(params)).ads.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ads/analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAdsAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAdsAnalyticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ads.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ads']['analytics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdsAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAdsAnalyticsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ads.analytics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ads/targeting_analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ads.targeting_analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['ads']['targeting_analytics']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAdsTargetingAnalyticsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ads.targeting_analytics.get({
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

export function getAdAccountsAdAccountIdAdsAdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ads/{ad_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdAdsAdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAdsAdIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ads(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['ads']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['ads']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdsAdIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAdsAdIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ads(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAdsCreditDiscountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ads_credit/discounts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAdsCreditDiscountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAdsCreditDiscountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ads_credit.discounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['discounts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdsCreditDiscountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAdsCreditDiscountsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ads_credit.discounts.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ads_credit.redeem.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['ads_credit']['redeem']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/advertiser_defined_events',
    toValue(params),
  ] as const
}

export function getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .advertiser_defined_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAdvertiserDefinedEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .advertiser_defined_events.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['delete']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['advertiser_defined_events']['patch']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/allowed_domains', toValue(params)] as const
}

export function getAdAccountsAdAccountIdAllowedDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAllowedDomainsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .allowed_domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['allowed_domains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAllowedDomainsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAllowedDomainsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .allowed_domains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAnalyticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['analytics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAnalyticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['analytics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAnalyticsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .analytics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAudienceInsightsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audience_insights',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAudienceInsightsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAudienceInsightsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .audience_insights.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audience_insights']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAudienceInsightsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAudienceInsightsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .audience_insights.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdAudiencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audiences',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAudiencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['audiences']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAudiencesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .audiences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAudiencesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdAudiencesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .audiences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .audiences.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audiences/shared/accounts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdAudiencesSharedAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdAudiencesSharedAccountsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .audiences.shared.accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['audiences']['shared']['accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAudiencesSharedAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAudiencesSharedAccountsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .audiences.shared.accounts.get({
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

export function getAdAccountsAdAccountIdAudiencesAudienceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/audiences/{audience_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdAudiencesAudienceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdAudiencesAudienceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .audiences(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['audiences']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdAudiencesAudienceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdAudiencesAudienceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .audiences(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0]>,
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
        .ad_accounts(toValue(params))
        .audiences(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['audiences']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .bid_floor.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['billing_invoice']>[0]
  >,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/billing_invoice/{billing_invoice_id}/download',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['billing_invoice']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoice']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .billing_invoice(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['billing_invoice']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .billing_invoice(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdBillingInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/billing_invoices',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdBillingInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdBillingInvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .billing_invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_invoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdBillingInvoicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdBillingInvoicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .billing_invoices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdBillingProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/billing_profiles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdBillingProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdBillingProfilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .billing_profiles.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['billing_profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdBillingProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdBillingProfilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .billing_profiles.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .bulk.download.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ad_accounts>['bulk']['download']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['bulk']['download']['post']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .bulk.upsert.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['bulk']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/bulk/{bulk_request_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdBulkBulkRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['bulk']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdBulkBulkRequestIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .bulk(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['bulk']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['bulk']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdBulkBulkRequestIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdBulkBulkRequestIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .bulk(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdCampaignAdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaign_ad_preview',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdCampaignAdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdCampaignAdPreviewQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .campaign_ad_preview.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdCampaignAdPreviewQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdCampaignAdPreviewQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .campaign_ad_preview.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['campaign_ad_preview']['post']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaigns',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdCampaignsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdCampaignsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .campaigns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdCampaignsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdCampaignsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .campaigns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .campaigns.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .campaigns.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaigns/analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdCampaignsAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdCampaignsAnalyticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .campaigns.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']['analytics']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdCampaignsAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdCampaignsAnalyticsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .campaigns.analytics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaigns/targeting_analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .campaigns.targeting_analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['campaigns']['targeting_analytics']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdCampaignsTargetingAnalyticsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .campaigns.targeting_analytics.get({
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

export function getAdAccountsAdAccountIdCampaignsCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['campaigns']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/campaigns/{campaign_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdCampaignsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['campaigns']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdCampaignsCampaignIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .campaigns(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['campaigns']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdCampaignsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdCampaignsCampaignIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .campaigns(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdConversionDeletionRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_deletion_requests',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdConversionDeletionRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdConversionDeletionRequestsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .conversion_deletion_requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdConversionDeletionRequestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdConversionDeletionRequestsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .conversion_deletion_requests.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0]
  >,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_deletion_requests/{request_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .conversion_deletion_requests(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .conversion_deletion_requests(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0]
  >,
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
        .ad_accounts(toValue(params))
        .conversion_deletion_requests(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_deletion_requests']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_eqs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdConversionEqsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdConversionEqsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .conversion_eqs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_eqs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdConversionEqsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdConversionEqsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .conversion_eqs.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['conversion_segments']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.ad_accounts>['conversion_segments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['conversion_segments']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0]
  >,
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
        .ad_accounts(toValue(params))
        .conversion_segments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0]
  >,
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
        .ad_accounts(toValue(params))
        .conversion_segments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_segments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_tags',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdConversionTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdConversionTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .conversion_tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdConversionTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdConversionTagsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .conversion_tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .conversion_tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['conversion_tags']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_tags/ocpm_eligible',
    toValue(params),
  ] as const
}

export function getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .conversion_tags.ocpm_eligible.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['conversion_tags']['ocpm_eligible']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdConversionTagsOcpmEligibleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .conversion_tags.ocpm_eligible.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdConversionTagsPageVisitQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_tags/page_visit',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdConversionTagsPageVisitQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdConversionTagsPageVisitQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .conversion_tags.page_visit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['conversion_tags']['page_visit']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdConversionTagsPageVisitQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdConversionTagsPageVisitQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .conversion_tags.page_visit.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']>[0]
  >,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/conversion_tags/{conversion_tag_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .conversion_tags(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['conversion_tags']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ad_accounts>['conversion_tags']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdConversionTagsConversionTagIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .conversion_tags(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdCustomerListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdCustomerListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdCustomerListsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .customer_lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdCustomerListsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdCustomerListsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .customer_lists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .customer_lists.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .customer_lists(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdCustomerListsCustomerListIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .customer_lists(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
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
        .ad_accounts(toValue(params))
        .customer_lists(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['patch']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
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
        .ad_accounts(toValue(params))
        .customer_lists(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.ad_accounts>['customer_lists']
                >['uploads']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']>[0]
  >,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads/{customer_list_upload_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .customer_lists(toValue(params2))
        .uploads(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .customer_lists(toValue(params2))
          .uploads(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']>[0]
  >,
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
        .ad_accounts(toValue(params))
        .customer_lists(toValue(params2))
        .uploads(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['customer_lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['customer_lists']>['uploads']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/customer_segments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdCustomerSegmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdCustomerSegmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .customer_segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdCustomerSegmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdCustomerSegmentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .customer_segments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .customer_segments.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['customer_segments']['patch']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client.ad_accounts(toValue(params)).events.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/insights/audiences',
    toValue(params),
  ] as const
}

export function getAdAccountsAdAccountIdInsightsAudiencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdInsightsAudiencesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .insights.audiences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['insights']['audiences']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdInsightsAudiencesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdInsightsAudiencesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .insights.audiences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdKeywordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/keywords', toValue(params), keyArgs] as const
}

export function getAdAccountsAdAccountIdKeywordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdKeywordsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .keywords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdKeywordsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdKeywordsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .keywords.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client.ad_accounts(toValue(params)).keywords.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .keywords.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/keywords/metrics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdKeywordsMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdKeywordsMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .keywords.metrics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['keywords']['metrics']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdKeywordsMetricsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdKeywordsMetricsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .keywords.metrics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/labels', toValue(params), keyArgs] as const
}

export function getAdAccountsAdAccountIdLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdLabelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdLabelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client.ad_accounts(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client.ad_accounts(toValue(params)).labels.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0]>,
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
        .ad_accounts(toValue(params))
        .labels(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ad_accounts>['labels']>['apply']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0]>,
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
        .ad_accounts(toValue(params))
        .labels(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/lead_forms',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdLeadFormsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdLeadFormsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .lead_forms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdLeadFormsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdLeadFormsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .lead_forms.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .lead_forms.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .lead_forms.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/lead_forms/{lead_form_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .lead_forms(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['lead_forms']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdLeadFormsLeadFormIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .lead_forms(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0]>,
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
        .ad_accounts(toValue(params))
        .lead_forms(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['lead_forms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/leads/subscriptions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdLeadsSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdLeadsSubscriptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .leads.subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdLeadsSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdLeadsSubscriptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .leads.subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0]
  >,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/leads/subscriptions/{subscription_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .leads.subscriptions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .leads.subscriptions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0]
  >,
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
        .ad_accounts(toValue(params))
        .leads.subscriptions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['leads']['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.ad_accounts>['leads']['subscriptions']
                >['delete']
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .leads_export.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['leads_export']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/leads_export/{leads_export_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['leads_export']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .leads_export(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['leads_export']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['leads_export']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdLeadsExportLeadsExportIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .leads_export(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdMmmReportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/mmm_reports',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdMmmReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdMmmReportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .mmm_reports.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['mmm_reports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdMmmReportsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdMmmReportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .mmm_reports.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .mmm_reports.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .msot.events.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/order_lines',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdOrderLinesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['order_lines']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdOrderLinesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .order_lines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdOrderLinesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdOrderLinesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .order_lines.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['order_lines']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/order_lines/{order_line_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['order_lines']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .order_lines(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['order_lines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['order_lines']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdOrderLinesOrderLineIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .order_lines(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdPinsAnalyticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/pins/analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdPinsAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdPinsAnalyticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .pins.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['pins']['analytics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdPinsAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdPinsAnalyticsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .pins.analytics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdProductGroupPromotionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/product_group_promotions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdProductGroupPromotionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdProductGroupPromotionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .product_group_promotions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdProductGroupPromotionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdProductGroupPromotionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .product_group_promotions.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']>[0]
  >,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/product_group_promotions/{product_group_promotion_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .product_group_promotions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['product_group_promotions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ad_accounts>['product_group_promotions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .product_group_promotions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdProductGroupsAnalyticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/product_groups/analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdProductGroupsAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdProductGroupsAnalyticsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .product_groups.analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['product_groups']['analytics']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdProductGroupsAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdProductGroupsAnalyticsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .product_groups.analytics.get({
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

export function getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/promotion_applied_entities',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .promotion_applied_entities.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['promotion_applied_entities']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdPromotionAppliedEntitiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .promotion_applied_entities.get({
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

export function getAdAccountsAdAccountIdPromotionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/promotions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdPromotionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['promotions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdPromotionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .promotions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdPromotionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdPromotionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .promotions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .promotions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .promotions.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/promotions/{promotion_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdPromotionsPromotionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdPromotionsPromotionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .promotions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ad_accounts>['promotions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdPromotionsPromotionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdPromotionsPromotionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .promotions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0]>,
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
        .ad_accounts(toValue(params))
        .promotions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['promotions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/publisher_blocklists',
    toValue(params),
  ] as const
}

export function getAdAccountsAdAccountIdPublisherBlocklistsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdPublisherBlocklistsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .publisher_blocklists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['publisher_blocklists']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdPublisherBlocklistsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdPublisherBlocklistsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .publisher_blocklists.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/reports', toValue(params), keyArgs] as const
}

export function getAdAccountsAdAccountIdReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['reports']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdReportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .reports.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['reports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdReportsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdReportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .reports.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client.ad_accounts(toValue(params)).reports.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/reports/brand_category_sku',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdReportsBrandCategorySkuQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdReportsBrandCategorySkuQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .reports.brand_category_sku.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['reports']['brand_category_sku']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdReportsBrandCategorySkuQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdReportsBrandCategorySkuQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .reports.brand_category_sku.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .sandbox.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/schedules',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdSchedulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['schedules']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdSchedulesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .schedules.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['schedules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdSchedulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdSchedulesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .schedules.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .schedules.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .schedules.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
) {
  return ['ad_accounts', '/ad_accounts/{ad_account_id}/ssio/accounts', toValue(params)] as const
}

export function getAdAccountsAdAccountIdSsioAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdSsioAccountsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ssio.accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdSsioAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdSsioAccountsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ssio.accounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ssio/insertion_orders/status',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ssio.insertion_orders.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdSsioInsertionOrdersStatusQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ssio.insertion_orders.status.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>[0]
  >,
) {
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ssio/insertion_orders/{pin_order_id}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ssio.insertion_orders(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ad_accounts>['ssio']['insertion_orders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ssio.insertion_orders(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdSsioOrderLinesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/ssio/order_lines',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdSsioOrderLinesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdSsioOrderLinesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .ssio.order_lines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['ssio']['order_lines']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdSsioOrderLinesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdSsioOrderLinesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .ssio.order_lines.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdTargetingAnalyticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/targeting_analytics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdTargetingAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: Parameters<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdTargetingAnalyticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .targeting_analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['targeting_analytics']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdTargetingAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdTargetingAnalyticsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .targeting_analytics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdAccountsAdAccountIdTargetingTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/targeting_templates',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdTargetingTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdTargetingTemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .targeting_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdTargetingTemplatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdTargetingTemplatesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .targeting_templates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.ad_accounts>['targeting_templates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['targeting_templates']['post']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>) {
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
        .ad_accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ad_accounts>['targeting_templates']['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/templates',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdTemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdTemplatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAdAccountsAdAccountIdTemplatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .templates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['templates']>[0]>,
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
        .ad_accounts(toValue(params))
        .templates(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ad_accounts>['templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ad_accounts',
    '/ad_accounts/{ad_account_id}/terms_of_service',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAdAccountsAdAccountIdTermsOfServiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdAccountsAdAccountIdTermsOfServiceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ad_accounts(toValue(params))
        .terms_of_service.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ad_accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ad_accounts>['terms_of_service']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdAccountsAdAccountIdTermsOfServiceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAdAccountsAdAccountIdTermsOfServiceQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ad_accounts(toValue(params))
          .terms_of_service.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getBoardsQueryOptions(options?: Parameters<typeof client.boards.get>[0]) {
  return {
    queryKey: getBoardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.boards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBoards<
  TData = Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.boards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.boards.get>>, { error: null }>['data'],
          ReturnType<typeof getBoardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBoardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.boards.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.boards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.boards.post>[0]
            options?: Parameters<typeof client.boards.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{board_id}', toValue(params), keyArgs] as const
}

export function getBoardsBoardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: Parameters<ReturnType<typeof client.boards>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsBoardIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBoardsBoardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsBoardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBoardsBoardIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBoardsBoardIdMutationKey() {
  return ['boards', '/boards/{board_id}', 'DELETE'] as const
}

export function getDeleteBoardsBoardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBoardsBoardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBoardsBoardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.boards>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{board_id}/pins', toValue(params), keyArgs] as const
}

export function getBoardsBoardIdPinsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsBoardIdPinsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .pins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['pins']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsBoardIdPinsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.boards>['pins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBoardsBoardIdPinsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .pins.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoardsBoardIdSectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: Parameters<ReturnType<typeof client.boards>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['boards', '/boards/{board_id}/sections', toValue(params), keyArgs] as const
}

export function getBoardsBoardIdSectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: Parameters<ReturnType<typeof client.boards>['sections']['get']>[0],
) {
  return {
    queryKey: computed(() => getBoardsBoardIdSectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.boards>['sections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsBoardIdSectionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoardsBoardIdSectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .sections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>) {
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
      const { data, error } = await client.boards(toValue(params)).sections.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['sections']>[0]>,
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
      const { data, error } = await client
        .boards(toValue(params))
        .sections(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['sections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['sections']>[0]>,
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
      const { data, error } = await client
        .boards(toValue(params))
        .sections(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['sections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.boards>['sections']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['sections']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'boards',
    '/boards/{board_id}/sections/{section_id}/pins',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoardsBoardIdSectionsSectionIdPinsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['sections']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBoardsBoardIdSectionsSectionIdPinsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .boards(toValue(params))
        .sections(toValue(params2))
        .pins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.boards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.boards>['sections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.boards>['sections']>['pins']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBoardsBoardIdSectionsSectionIdPinsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBoardsBoardIdSectionsSectionIdPinsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .boards(toValue(params))
          .sections(toValue(params2))
          .pins.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.business_access.business_hierarchy>[0]>) {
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
        .business_hierarchy(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.business_access.business_hierarchy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.business_access.business_hierarchy
                >['brand_accounts']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.business_access.business_hierarchy>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']>[0]
  >,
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
        .business_hierarchy(toValue(params))
        .brand_accounts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.business_access.business_hierarchy>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.business_access.business_hierarchy>['brand_accounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.business_access.business_rmn_invites>[0]>) {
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
        .business_rmn_invites(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.business_access.business_rmn_invites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBusinessesEmployersQueryOptions(
  options?: Parameters<typeof client.businesses.employers.get>[0],
) {
  return {
    queryKey: getBusinessesEmployersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.businesses.employers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.businesses.employers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.businesses.employers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesEmployersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.businesses.employers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBusinessesEmployersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.businesses.employers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['ad_account_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/ad_account_requests',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdAdAccountRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['ad_account_requests']['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessesBusinessIdAdAccountRequestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .ad_account_requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['ad_account_requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdAdAccountRequestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdAdAccountRequestsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .ad_account_requests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: Parameters<ReturnType<typeof client.businesses>['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/analytics', toValue(params), keyArgs] as const
}

export function getBusinessesBusinessIdAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: Parameters<ReturnType<typeof client.businesses>['analytics']['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessesBusinessIdAnalyticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['analytics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBusinessesBusinessIdAnalyticsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .analytics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: Parameters<
    ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/analytics/aggregated_timeline',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: Parameters<
    ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .analytics.aggregated_timeline.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.businesses>['analytics']['aggregated_timeline']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdAnalyticsAggregatedTimelineQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .analytics.aggregated_timeline.get({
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

export function getPostBusinessesBusinessIdAssetGroupsMutationKey() {
  return ['businesses', '/businesses/{business_id}/asset_groups', 'POST'] as const
}

export function getPostBusinessesBusinessIdAssetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['asset_groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client
        .businesses(toValue(params))
        .asset_groups.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client
        .businesses(toValue(params))
        .asset_groups.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client
        .businesses(toValue(params))
        .asset_groups.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/assets', toValue(params), keyArgs] as const
}

export function getBusinessesBusinessIdAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['assets']['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessesBusinessIdAssetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['assets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdAssetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBusinessesBusinessIdAssetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .assets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdAssetsAssetIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['assets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/assets/{asset_id}/members',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdAssetsAssetIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['assets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessesBusinessIdAssetsAssetIdMembersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .assets(toValue(params2))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['assets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['assets']>['members']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdAssetsAssetIdMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdAssetsAssetIdMembersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .assets(toValue(params2))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdAssetsAssetIdPartnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['assets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/assets/{asset_id}/partners',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdAssetsAssetIdPartnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['assets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessesBusinessIdAssetsAssetIdPartnersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .assets(toValue(params2))
        .partners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['assets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['assets']>['partners']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdAssetsAssetIdPartnersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdAssetsAssetIdPartnersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .assets(toValue(params2))
          .partners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdAudiencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['audiences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/audiences', toValue(params), keyArgs] as const
}

export function getBusinessesBusinessIdAudiencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['audiences']['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessesBusinessIdAudiencesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .audiences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['audiences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdAudiencesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBusinessesBusinessIdAudiencesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .audiences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: Parameters<
    ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/audiences/shared/accounts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdAudiencesSharedAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: Parameters<
    ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessesBusinessIdAudiencesSharedAccountsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .audiences.shared.accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.businesses>['audiences']['shared']['accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdAudiencesSharedAccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdAudiencesSharedAccountsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .audiences.shared.accounts.get({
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

export function getBusinessesBusinessIdInvitesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['invites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/invites', toValue(params), keyArgs] as const
}

export function getBusinessesBusinessIdInvitesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['invites']['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessesBusinessIdInvitesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .invites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['invites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdInvitesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBusinessesBusinessIdInvitesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .invites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client.businesses(toValue(params)).invites.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client.businesses(toValue(params)).invites.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.businesses>['invites']['assets']['access']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/members', toValue(params), keyArgs] as const
}

export function getBusinessesBusinessIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessesBusinessIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBusinessesBusinessIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client.businesses(toValue(params)).members.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client.businesses(toValue(params)).members.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.businesses>['members']['assets']['access']['patch']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['members']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/members/{member_id}/assets',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdMembersMemberIdAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['members']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessesBusinessIdMembersMemberIdAssetsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .members(toValue(params2))
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['members']>['assets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdMembersMemberIdAssetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdMembersMemberIdAssetsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .members(toValue(params2))
          .assets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdPartnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['partners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{business_id}/partners', toValue(params), keyArgs] as const
}

export function getBusinessesBusinessIdPartnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.businesses>['partners']['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessesBusinessIdPartnersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .partners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businesses>['partners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdPartnersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBusinessesBusinessIdPartnersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .partners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client
        .businesses(toValue(params))
        .partners.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client
        .businesses(toValue(params))
        .partners.assets.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.businesses>['partners']['assets']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.businesses>['partners']['assets']['delete']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
      const { data, error } = await client
        .businesses(toValue(params))
        .partners.assets.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.businesses>['partners']['assets']['patch']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['partners']>[0]>,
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
        .businesses(toValue(params))
        .partners(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['partners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['partners']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
    >[0]
  >,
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
        .businesses(toValue(params))
        .partners(toValue(params2))
        .ad_account_requests(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['partners']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
                    ReturnType<typeof client.businesses>['partners']
                  >['ad_account_requests']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['partners']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
    >[0]
  >,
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
        .businesses(toValue(params))
        .partners(toValue(params2))
        .ad_account_requests(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['partners']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.businesses>['partners']>['ad_account_requests']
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
                    ReturnType<typeof client.businesses>['partners']
                  >['ad_account_requests']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['partners']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/partners/{partner_id}/assets',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdPartnersPartnerIdAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['partners']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessesBusinessIdPartnersPartnerIdAssetsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .partners(toValue(params2))
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['partners']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['partners']>['assets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdPartnersPartnerIdAssetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdPartnersPartnerIdAssetsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .partners(toValue(params2))
          .assets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.businesses>['requests']['assets']['access']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/rmn/contracts/{contract_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdRmnContractsContractIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessesBusinessIdRmnContractsContractIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .rmn.contracts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.businesses>['rmn']['contracts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessesBusinessIdRmnContractsContractIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdRmnContractsContractIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .rmn.contracts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0]
  >,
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
        .businesses(toValue(params))
        .rmn.contracts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.businesses>['rmn']['contracts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.businesses>['rmn']['contracts']
              >['process']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.businesses>['rmn']['contracts']
              >['process']['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['allowed_domains']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'businesses',
    '/businesses/{business_id}/rmn/partners/{partner_id}/allowed_domains',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.businesses>['rmn']['partners']>['allowed_domains']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .rmn.partners(toValue(params2))
        .allowed_domains.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomainsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .rmn.partners(toValue(params2))
          .allowed_domains.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.businesses>['rmn']['partners']
    >['contracts']['history']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businesses(toValue(params))
        .rmn.partners(toValue(params2))
        .contracts.history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistoryQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businesses(toValue(params))
          .rmn.partners(toValue(params2))
          .contracts.history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0]>,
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
        .businesses(toValue(params))
        .rmn.partners(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['rmn']['partners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.businesses>['rmn']['partners']
                >['invite']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['system_users']>[0]>,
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
        .businesses(toValue(params))
        .system_users(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.businesses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.businesses>['system_users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCatalogsQueryOptions(options?: Parameters<typeof client.catalogs.get>[0]) {
  return {
    queryKey: getCatalogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCatalogs<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
          ReturnType<typeof getCatalogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCatalogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.catalogs.post>[0]
            options?: Parameters<typeof client.catalogs.post>[1]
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

export function getCatalogsAvailableFilterValuesQueryOptions(
  options: Parameters<typeof client.catalogs.available_filter_values.get>[0],
) {
  return {
    queryKey: getCatalogsAvailableFilterValuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs.available_filter_values.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.catalogs.available_filter_values.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsAvailableFilterValuesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCatalogsAvailableFilterValuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs.available_filter_values.get({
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

export function getCatalogsFeedsQueryKey(
  options?: Parameters<typeof client.catalogs.feeds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/feeds', keyArgs] as const
}

export function getCatalogsFeedsQueryOptions(
  options?: Parameters<typeof client.catalogs.feeds.get>[0],
) {
  return {
    queryKey: getCatalogsFeedsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs.feeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCatalogsFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.catalogs.feeds.get>>, { error: null }>['data'],
          ReturnType<typeof getCatalogsFeedsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCatalogsFeedsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs.feeds.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.catalogs.feeds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.catalogs.feeds.post>[0]
            options?: Parameters<typeof client.catalogs.feeds.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/feeds/{feed_id}', toValue(params), keyArgs] as const
}

export function getCatalogsFeedsFeedIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogsFeedsFeedIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs
        .feeds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs.feeds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsFeedsFeedIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCatalogsFeedsFeedIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs
          .feeds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>) {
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
      const { data, error } = await client.catalogs.feeds(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>) {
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
      const { data, error } = await client.catalogs.feeds(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>) {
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
      const { data, error } = await client.catalogs
        .feeds(toValue(params))
        .ingest.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/feeds/{feed_id}/processing_results',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCatalogsFeedsFeedIdProcessingResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogsFeedsFeedIdProcessingResultsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs
        .feeds(toValue(params))
        .processing_results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.feeds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.catalogs.feeds>['processing_results']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsFeedsFeedIdProcessingResultsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCatalogsFeedsFeedIdProcessingResultsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs
          .feeds(toValue(params))
          .processing_results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.catalogs.items.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.catalogs.items.post>[0]
            options?: Parameters<typeof client.catalogs.items.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.items.batch>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.items.batch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/items/batch/{batch_id}', toValue(params), keyArgs] as const
}

export function getCatalogsItemsBatchBatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.items.batch>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.items.batch>['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogsItemsBatchBatchIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs.items
        .batch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.items.batch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs.items.batch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsItemsBatchBatchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCatalogsItemsBatchBatchIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs.items
          .batch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.processing_results>[0]>,
  options?: Parameters<
    ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/processing_results/{processing_result_id}/item_issues',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.processing_results>[0]>,
  options?: Parameters<
    ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs
        .processing_results(toValue(params))
        .item_issues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.processing_results>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.catalogs.processing_results>['item_issues']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCatalogsProcessingResultsProcessingResultIdItemIssuesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs
          .processing_results(toValue(params))
          .item_issues.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getCatalogsProductGroupsQueryOptions(
  options?: Parameters<typeof client.catalogs.product_groups.get>[0],
) {
  return {
    queryKey: getCatalogsProductGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs.product_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.catalogs.product_groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsProductGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.product_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCatalogsProductGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs.product_groups.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/product_groups/{product_group_id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCatalogsProductGroupsProductGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogsProductGroupsProductGroupIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs
        .product_groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs.product_groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsProductGroupsProductGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCatalogsProductGroupsProductGroupIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs
          .product_groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>) {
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
      const { data, error } = await client.catalogs
        .product_groups(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>) {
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
      const { data, error } = await client.catalogs
        .product_groups(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/product_groups/{product_group_id}/product_counts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCatalogsProductGroupsProductGroupIdProductCountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCatalogsProductGroupsProductGroupIdProductCountsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs
        .product_groups(toValue(params))
        .product_counts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.catalogs.product_groups>['product_counts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsProductGroupsProductGroupIdProductCountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCatalogsProductGroupsProductGroupIdProductCountsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs
          .product_groups(toValue(params))
          .product_counts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCatalogsProductGroupsProductGroupIdProductsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/product_groups/{product_group_id}/products',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCatalogsProductGroupsProductGroupIdProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.product_groups>['products']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCatalogsProductGroupsProductGroupIdProductsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs
        .product_groups(toValue(params))
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.product_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.catalogs.product_groups>['products']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsProductGroupsProductGroupIdProductsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCatalogsProductGroupsProductGroupIdProductsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs
          .product_groups(toValue(params))
          .products.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.catalogs.products.get_by_product_group_filters.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.catalogs.products.get_by_product_group_filters.post>[0]
            options?: Parameters<
              typeof client.catalogs.products.get_by_product_group_filters.post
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

export function getCatalogsReportsQueryOptions(
  options: Parameters<typeof client.catalogs.reports.get>[0],
) {
  return {
    queryKey: getCatalogsReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs.reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCatalogsReports<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.catalogs.reports.get>>, { error: null }>['data'],
          ReturnType<typeof getCatalogsReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCatalogsReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs.reports.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.catalogs.reports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.catalogs.reports.post>[0]
            options?: Parameters<typeof client.catalogs.reports.post>[1]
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

export function getCatalogsReportsStatsQueryOptions(
  options: Parameters<typeof client.catalogs.reports.stats.get>[0],
) {
  return {
    queryKey: getCatalogsReportsStatsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs.reports.stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.catalogs.reports.stats.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsReportsStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.reports.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCatalogsReportsStatsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs.reports.stats.get({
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

export function getCatalogsSupplementalFeedsQueryKey(
  options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/supplemental_feeds', keyArgs] as const
}

export function getCatalogsSupplementalFeedsQueryOptions(
  options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0],
) {
  return {
    queryKey: getCatalogsSupplementalFeedsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs.supplemental_feeds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.catalogs.supplemental_feeds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsSupplementalFeedsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.catalogs.supplemental_feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCatalogsSupplementalFeedsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs.supplemental_feeds.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.supplemental_feeds>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/supplemental_feeds/{feed_id}', toValue(params), keyArgs] as const
}

export function getCatalogsSupplementalFeedsFeedIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.supplemental_feeds>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogsSupplementalFeedsFeedIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogs
        .supplemental_feeds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.supplemental_feeds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs.supplemental_feeds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsSupplementalFeedsFeedIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCatalogsSupplementalFeedsFeedIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogs
          .supplemental_feeds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs.supplemental_feeds>[0]>) {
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
      const { data, error } = await client.catalogs
        .supplemental_feeds(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.supplemental_feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs.supplemental_feeds>[0]>) {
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
      const { data, error } = await client.catalogs
        .supplemental_feeds(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs.supplemental_feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>) {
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
      const { data, error } = await client.catalogs(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCatalogsCatalogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>) {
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
        .catalogs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .catalogs(toValue(params))
        .auto_localization_configs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.catalogs>['auto_localization_configs']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .catalogs(toValue(params))
          .auto_localization_configs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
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
        .catalogs(toValue(params))
        .auto_localization_configs(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.catalogs>['auto_localization_configs']
    >['translations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .catalogs(toValue(params))
        .auto_localization_configs(toValue(params2))
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .catalogs(toValue(params))
          .auto_localization_configs(toValue(params2))
          .translations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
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
        .catalogs(toValue(params))
        .auto_localization_configs(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['auto_localization_configs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/{catalog_id}/country_locale_mapping',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCatalogsCatalogIdCountryLocaleMappingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogsCatalogIdCountryLocaleMappingQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .catalogs(toValue(params))
        .country_locale_mapping.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsCatalogIdCountryLocaleMappingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCatalogsCatalogIdCountryLocaleMappingQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .catalogs(toValue(params))
          .country_locale_mapping.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>) {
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
        .catalogs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.catalogs>['country_locale_mapping']['put']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>) {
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
        .catalogs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>) {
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
        .catalogs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.catalogs>['local_inventory_items']['batch']['post']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>) {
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
        .catalogs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.catalogs>['local_inventory_items']['query']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/{catalog_id}/local_stores', toValue(params), keyArgs] as const
}

export function getCatalogsCatalogIdLocalStoresQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogs>['local_stores']['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogsCatalogIdLocalStoresQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .catalogs(toValue(params))
        .local_stores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs>['local_stores']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsCatalogIdLocalStoresQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCatalogsCatalogIdLocalStoresQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .catalogs(toValue(params))
          .local_stores.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>) {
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
      const { data, error } = await client
        .catalogs(toValue(params))
        .local_stores.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>) {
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
      const { data, error } = await client
        .catalogs(toValue(params))
        .local_stores.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>) {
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
      const { data, error } = await client
        .catalogs(toValue(params))
        .local_stores.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalogs',
    '/catalogs/{catalog_id}/supplemental_items/batch/{batch_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .catalogs(toValue(params))
        .supplemental_items.batch(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.catalogs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.catalogs>['supplemental_items']['batch']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCatalogsCatalogIdSupplementalItemsBatchBatchIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .catalogs(toValue(params))
          .supplemental_items.batch(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getIntegrationsQueryOptions(
  options?: Parameters<typeof client.integrations.get>[0],
) {
  return {
    queryKey: getIntegrationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIntegrations<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
          ReturnType<typeof getIntegrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIntegrationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.integrations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.integrations.commerce>[0]>,
) {
  return ['integrations', '/integrations/commerce/{external_business_id}', toValue(params)] as const
}

export function getIntegrationsCommerceExternalBusinessIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations.commerce>[0]>,
  options?: Parameters<ReturnType<typeof client.integrations.commerce>['get']>[0],
) {
  return {
    queryKey: computed(() => getIntegrationsCommerceExternalBusinessIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.integrations
        .commerce(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.integrations.commerce>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations.commerce>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntegrationsCommerceExternalBusinessIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIntegrationsCommerceExternalBusinessIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.integrations
          .commerce(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.integrations.commerce>[0]>) {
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
      const { data, error } = await client.integrations
        .commerce(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.integrations.commerce>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.integrations.commerce>[0]>) {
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
      const { data, error } = await client.integrations
        .commerce(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.integrations.commerce>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.logs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.integrations.logs.post>[0]
            options?: Parameters<typeof client.integrations.logs.post>[1]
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

export function getIntegrationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
) {
  return ['integrations', '/integrations/{id}', toValue(params)] as const
}

export function getIntegrationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getIntegrationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .integrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntegrationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIntegrationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .integrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMediaQueryKey(options?: Parameters<typeof client.media.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media', '/media', keyArgs] as const
}

export function getMediaQueryOptions(options?: Parameters<typeof client.media.get>[0]) {
  return {
    queryKey: getMediaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.media.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMedia<
  TData = Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.media.get>>, { error: null }>['data'],
          ReturnType<typeof getMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMediaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.media.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.media.post>[0]
            options?: Parameters<typeof client.media.post>[1]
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

export function getMediaMediaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
) {
  return ['media', '/media/{media_id}', toValue(params)] as const
}

export function getMediaMediaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: Parameters<ReturnType<typeof client.media>['get']>[0],
) {
  return {
    queryKey: computed(() => getMediaMediaIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .media(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMediaMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMediaMediaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMediaMediaIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .media(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMediaLibraryBusinessesBusinessIdAssetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'media_library',
    '/media_library/businesses/{business_id}/assets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMediaLibraryBusinessesBusinessIdAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>,
  options?: Parameters<ReturnType<typeof client.media_library.businesses>['assets']['get']>[0],
) {
  return {
    queryKey: computed(() => getMediaLibraryBusinessesBusinessIdAssetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.media_library
        .businesses(toValue(params))
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMediaLibraryBusinessesBusinessIdAssetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMediaLibraryBusinessesBusinessIdAssetsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.media_library
          .businesses(toValue(params))
          .assets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.media_library.businesses>['assets']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.media_library.businesses>['assets']['post']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>) {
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
        .businesses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.media_library.businesses>['assets']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.media_library.businesses>['assets']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.media_library.businesses>['assets']['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.media_library.businesses>['assets']>[0]
  >,
) {
  return [
    'media_library',
    '/media_library/businesses/{business_id}/assets/{asset_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.media_library.businesses>['assets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.media_library
        .businesses(toValue(params))
        .assets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.media_library.businesses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.media_library.businesses>['assets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.media_library.businesses>['assets']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMediaLibraryBusinessesBusinessIdAssetsAssetIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.media_library
          .businesses(toValue(params))
          .assets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantMerchantIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.merchant>[0]>,
) {
  return ['merchant', '/merchant/{merchant_id}/status', toValue(params)] as const
}

export function getMerchantMerchantIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchant>[0]>,
  options?: Parameters<ReturnType<typeof client.merchant>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantMerchantIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchant(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchant>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantMerchantIdStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantMerchantIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchant(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.post>[0]
            options?: Parameters<typeof client.notifications.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getOverlayAssignmentRulesQueryOptions(
  options?: Parameters<typeof client.overlay_assignment_rules.get>[0],
) {
  return {
    queryKey: getOverlayAssignmentRulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.overlay_assignment_rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.overlay_assignment_rules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOverlayAssignmentRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.overlay_assignment_rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOverlayAssignmentRulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.overlay_assignment_rules.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.overlay_assignment_rules>[0]>,
) {
  return ['overlay_assignment_rules', '/overlay_assignment_rules/{id}', toValue(params)] as const
}

export function getOverlayAssignmentRulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.overlay_assignment_rules>[0]>,
  options?: Parameters<ReturnType<typeof client.overlay_assignment_rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getOverlayAssignmentRulesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .overlay_assignment_rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.overlay_assignment_rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.overlay_assignment_rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOverlayAssignmentRulesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOverlayAssignmentRulesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .overlay_assignment_rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.overlay_assignment_rules>[0]>) {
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
      const { data, error } = await client
        .overlay_assignment_rules(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.overlay_assignment_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.overlay_assignment_rules>[0]>) {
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
      const { data, error } = await client
        .overlay_assignment_rules(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.overlay_assignment_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOverlaysQueryOptions(options?: Parameters<typeof client.overlays.get>[0]) {
  return {
    queryKey: getOverlaysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.overlays.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOverlays<
  TData = Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.overlays.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.overlays.get>>, { error: null }>['data'],
          ReturnType<typeof getOverlaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.overlays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOverlaysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.overlays.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.overlays.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.overlays.post>[0]
            options?: Parameters<typeof client.overlays.post>[1]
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

export function getOverlaysIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.overlays>[0]>,
) {
  return ['overlays', '/overlays/{id}', toValue(params)] as const
}

export function getOverlaysIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.overlays>[0]>,
  options?: Parameters<ReturnType<typeof client.overlays>['get']>[0],
) {
  return {
    queryKey: computed(() => getOverlaysIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .overlays(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOverlaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.overlays>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.overlays>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOverlaysIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.overlays>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOverlaysIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .overlays(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.overlays>[0]>) {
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
      const { data, error } = await client.overlays(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.overlays>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.overlays>[0]>) {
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
      const { data, error } = await client.overlays(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOverlaysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.overlays>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.overlays>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPinsQueryOptions(options?: Parameters<typeof client.pins.get>[0]) {
  return {
    queryKey: getPinsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePins<
  TData = Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pins.get>>, { error: null }>['data'],
          ReturnType<typeof getPinsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPinsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pins.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pins.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pins.post>[0]
            options?: Parameters<typeof client.pins.post>[1]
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

export function getPinsAnalyticsQueryOptions(
  options: Parameters<typeof client.pins.analytics.get>[0],
) {
  return {
    queryKey: getPinsAnalyticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pins.analytics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePinsAnalytics<
  TData = Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pins.analytics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pins.analytics.get>>, { error: null }>['data'],
          ReturnType<typeof getPinsAnalyticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pins.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPinsAnalyticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pins.analytics.get({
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

export function getPinsPinIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: Parameters<ReturnType<typeof client.pins>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/{pin_id}', toValue(params), keyArgs] as const
}

export function getPinsPinIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: Parameters<ReturnType<typeof client.pins>['get']>[0],
) {
  return {
    queryKey: computed(() => getPinsPinIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pins(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePinsPinId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pins>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPinsPinIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPinsPinIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pins(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePinsPinIdMutationKey() {
  return ['pins', '/pins/{pin_id}', 'DELETE'] as const
}

export function getDeletePinsPinIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>) {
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
      const { data, error } = await client.pins(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePinsPinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>) {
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
      const { data, error } = await client.pins(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPinsPinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pins>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/{pin_id}/analytics', toValue(params), keyArgs] as const
}

export function getPinsPinIdAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0],
) {
  return {
    queryKey: computed(() => getPinsPinIdAnalyticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pins(toValue(params))
        .analytics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pins>['analytics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPinsPinIdAnalyticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.pins>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPinsPinIdAnalyticsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pins(toValue(params))
          .analytics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPinsPinIdProductTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: Parameters<ReturnType<typeof client.pins>['product_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins', '/pins/{pin_id}/product_tags', toValue(params), keyArgs] as const
}

export function getPinsPinIdProductTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: Parameters<ReturnType<typeof client.pins>['product_tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getPinsPinIdProductTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pins(toValue(params))
        .product_tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pins>['product_tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPinsPinIdProductTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPinsPinIdProductTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pins(toValue(params))
          .product_tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>) {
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
      const { data, error } = await client.pins(toValue(params)).product_tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>) {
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
        .pins(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.pins>['product_tags']['bulk-delete']['post']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>) {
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
      const { data, error } = await client.pins(toValue(params)).save.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.pins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getResourcesAdAccountCountriesQueryOptions(
  options?: Parameters<typeof client.resources.ad_account_countries.get>[0],
) {
  return {
    queryKey: getResourcesAdAccountCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources.ad_account_countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.resources.ad_account_countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesAdAccountCountriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getResourcesAdAccountCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources.ad_account_countries.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getResourcesDeliveryMetricsQueryOptions(
  options?: Parameters<typeof client.resources.delivery_metrics.get>[0],
) {
  return {
    queryKey: getResourcesDeliveryMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources.delivery_metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.resources.delivery_metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesDeliveryMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.delivery_metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesDeliveryMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources.delivery_metrics.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getResourcesLeadFormQuestionsQueryKey() {
  return ['resources', '/resources/lead_form_questions'] as const
}

export function getResourcesLeadFormQuestionsQueryOptions(
  options?: Parameters<typeof client.resources.lead_form_questions.get>[0],
) {
  return {
    queryKey: getResourcesLeadFormQuestionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources.lead_form_questions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.resources.lead_form_questions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesLeadFormQuestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.lead_form_questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesLeadFormQuestionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources.lead_form_questions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getResourcesMetricsReadyStateQueryKey(
  options: Parameters<typeof client.resources.metrics_ready_state.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/metrics_ready_state', keyArgs] as const
}

export function getResourcesMetricsReadyStateQueryOptions(
  options: Parameters<typeof client.resources.metrics_ready_state.get>[0],
) {
  return {
    queryKey: getResourcesMetricsReadyStateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources.metrics_ready_state.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.resources.metrics_ready_state.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesMetricsReadyStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.metrics_ready_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesMetricsReadyStateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources.metrics_ready_state.get({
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

export function getResourcesTargetingInterestsInterestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.targeting.interests>[0]>,
) {
  return ['resources', '/resources/targeting/interests/{interest_id}', toValue(params)] as const
}

export function getResourcesTargetingInterestsInterestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.targeting.interests>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.targeting.interests>['get']>[0],
) {
  return {
    queryKey: computed(() => getResourcesTargetingInterestsInterestIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources.targeting
        .interests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.resources.targeting.interests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.targeting.interests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesTargetingInterestsInterestIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getResourcesTargetingInterestsInterestIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources.targeting
          .interests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getResourcesTargetingTargetingTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.targeting>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.targeting>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/targeting/{targeting_type}', toValue(params), keyArgs] as const
}

export function getResourcesTargetingTargetingTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.targeting>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.targeting>['get']>[0],
) {
  return {
    queryKey: computed(() => getResourcesTargetingTargetingTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources
        .targeting(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.resources.targeting>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.targeting>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesTargetingTargetingTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getResourcesTargetingTargetingTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources
          .targeting(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchBoardsQueryKey(options?: Parameters<typeof client.search.boards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/boards', keyArgs] as const
}

export function getSearchBoardsQueryOptions(
  options?: Parameters<typeof client.search.boards.get>[0],
) {
  return {
    queryKey: getSearchBoardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.boards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchBoards<
  TData = Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.boards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.boards.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchBoardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchBoardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.boards.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchPartnerPinsQueryKey(
  options: Parameters<typeof client.search.partner.pins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/partner/pins', keyArgs] as const
}

export function getSearchPartnerPinsQueryOptions(
  options: Parameters<typeof client.search.partner.pins.get>[0],
) {
  return {
    queryKey: getSearchPartnerPinsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.partner.pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.partner.pins.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.partner.pins.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchPartnerPinsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.partner.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchPartnerPinsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.partner.pins.get({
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

export function getSearchPinsQueryKey(options: Parameters<typeof client.search.pins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/pins', keyArgs] as const
}

export function getSearchPinsQueryOptions(options: Parameters<typeof client.search.pins.get>[0]) {
  return {
    queryKey: getSearchPinsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchPins<
  TData = Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.pins.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.pins.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchPinsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchPinsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.pins.get({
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

export function getTermsRelatedQueryKey(options: Parameters<typeof client.terms.related.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms', '/terms/related', keyArgs] as const
}

export function getTermsRelatedQueryOptions(
  options: Parameters<typeof client.terms.related.get>[0],
) {
  return {
    queryKey: getTermsRelatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.terms.related.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTermsRelated<
  TData = Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms.related.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.terms.related.get>>, { error: null }>['data'],
          ReturnType<typeof getTermsRelatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.terms.related.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTermsRelatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.terms.related.get({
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

export function getTermsSuggestedQueryKey(
  options: Parameters<typeof client.terms.suggested.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terms', '/terms/suggested', keyArgs] as const
}

export function getTermsSuggestedQueryOptions(
  options: Parameters<typeof client.terms.suggested.get>[0],
) {
  return {
    queryKey: getTermsSuggestedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.terms.suggested.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTermsSuggested<
  TData = Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terms.suggested.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.terms.suggested.get>>, { error: null }>['data'],
          ReturnType<typeof getTermsSuggestedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.terms.suggested.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTermsSuggestedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.terms.suggested.get({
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

export function getTrendsEditorialArticlesQueryKey(
  options: Parameters<typeof client.trends.editorial_articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/editorial_articles', keyArgs] as const
}

export function getTrendsEditorialArticlesQueryOptions(
  options: Parameters<typeof client.trends.editorial_articles.get>[0],
) {
  return {
    queryKey: getTrendsEditorialArticlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.trends.editorial_articles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.trends.editorial_articles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrendsEditorialArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.editorial_articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrendsEditorialArticlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.trends.editorial_articles.get({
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

export function getTrendsKeywordsRegionTopTrendTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.trends.keywords>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.trends.keywords>['top']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'trends',
    '/trends/keywords/{region}/top/{trend_type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTrendsKeywordsRegionTopTrendTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.trends.keywords>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.trends.keywords>['top']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTrendsKeywordsRegionTopTrendTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.trends
        .keywords(toValue(params))
        .top(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.trends.keywords>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.trends.keywords>['top']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.trends.keywords>['top']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTrendsKeywordsRegionTopTrendTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTrendsKeywordsRegionTopTrendTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.trends
          .keywords(toValue(params))
          .top(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getTrendsProductCategoriesDetailsQueryOptions(
  options: Parameters<typeof client.trends.product_categories.details.get>[0],
) {
  return {
    queryKey: getTrendsProductCategoriesDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.trends.product_categories.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.trends.product_categories.details.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrendsProductCategoriesDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getTrendsProductCategoriesDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.trends.product_categories.details.get({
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

export function getTrendsProductCategoriesTrendingQueryKey(
  options: Parameters<typeof client.trends.product_categories.trending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/product_categories/trending', keyArgs] as const
}

export function getTrendsProductCategoriesTrendingQueryOptions(
  options: Parameters<typeof client.trends.product_categories.trending.get>[0],
) {
  return {
    queryKey: getTrendsProductCategoriesTrendingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.trends.product_categories.trending.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.trends.product_categories.trending.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrendsProductCategoriesTrendingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getTrendsProductCategoriesTrendingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.trends.product_categories.trending.get({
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

export function getTrendsTopicsFeaturedQueryKey(
  options: Parameters<typeof client.trends.topics.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trends', '/trends/topics/featured', keyArgs] as const
}

export function getTrendsTopicsFeaturedQueryOptions(
  options: Parameters<typeof client.trends.topics.featured.get>[0],
) {
  return {
    queryKey: getTrendsTopicsFeaturedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.trends.topics.featured.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.trends.topics.featured.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.trends.topics.featured.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrendsTopicsFeaturedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trends.topics.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrendsTopicsFeaturedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.trends.topics.featured.get({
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

export function getUserAccountQueryKey(options?: Parameters<typeof client.user_account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account', keyArgs] as const
}

export function getUserAccountQueryOptions(
  options?: Parameters<typeof client.user_account.get>[0],
) {
  return {
    queryKey: getUserAccountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserAccount<
  TData = Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user_account.get>>, { error: null }>['data'],
          ReturnType<typeof getUserAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserAccountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserAccountAnalyticsQueryKey(
  options: Parameters<typeof client.user_account.analytics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/analytics', keyArgs] as const
}

export function getUserAccountAnalyticsQueryOptions(
  options: Parameters<typeof client.user_account.analytics.get>[0],
) {
  return {
    queryKey: getUserAccountAnalyticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.analytics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user_account.analytics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user_account.analytics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountAnalyticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user_account.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserAccountAnalyticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.analytics.get({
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

export function getUserAccountAnalyticsTopPinsQueryKey(
  options: Parameters<typeof client.user_account.analytics.top_pins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/analytics/top_pins', keyArgs] as const
}

export function getUserAccountAnalyticsTopPinsQueryOptions(
  options: Parameters<typeof client.user_account.analytics.top_pins.get>[0],
) {
  return {
    queryKey: getUserAccountAnalyticsTopPinsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.analytics.top_pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user_account.analytics.top_pins.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountAnalyticsTopPinsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getUserAccountAnalyticsTopPinsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.analytics.top_pins.get({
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

export function getUserAccountAnalyticsTopVideoPinsQueryKey(
  options: Parameters<typeof client.user_account.analytics.top_video_pins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/analytics/top_video_pins', keyArgs] as const
}

export function getUserAccountAnalyticsTopVideoPinsQueryOptions(
  options: Parameters<typeof client.user_account.analytics.top_video_pins.get>[0],
) {
  return {
    queryKey: getUserAccountAnalyticsTopVideoPinsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.analytics.top_video_pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user_account.analytics.top_video_pins.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountAnalyticsTopVideoPinsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getUserAccountAnalyticsTopVideoPinsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.analytics.top_video_pins.get({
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

export function getUserAccountBusinessesQueryKey() {
  return ['user_account', '/user_account/businesses'] as const
}

export function getUserAccountBusinessesQueryOptions(
  options?: Parameters<typeof client.user_account.businesses.get>[0],
) {
  return {
    queryKey: getUserAccountBusinessesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.businesses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user_account.businesses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user_account.businesses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountBusinessesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.businesses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserAccountBusinessesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.businesses.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserAccountFollowersQueryKey(
  options?: Parameters<typeof client.user_account.followers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/followers', keyArgs] as const
}

export function getUserAccountFollowersQueryOptions(
  options?: Parameters<typeof client.user_account.followers.get>[0],
) {
  return {
    queryKey: getUserAccountFollowersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.followers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user_account.followers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user_account.followers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountFollowersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.followers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserAccountFollowersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.followers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserAccountFollowingQueryKey(
  options?: Parameters<typeof client.user_account.following.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/following', keyArgs] as const
}

export function getUserAccountFollowingQueryOptions(
  options?: Parameters<typeof client.user_account.following.get>[0],
) {
  return {
    queryKey: getUserAccountFollowingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.following.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user_account.following.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user_account.following.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountFollowingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.following.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserAccountFollowingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.following.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserAccountFollowingBoardsQueryKey(
  options?: Parameters<typeof client.user_account.following.boards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_account', '/user_account/following/boards', keyArgs] as const
}

export function getUserAccountFollowingBoardsQueryOptions(
  options?: Parameters<typeof client.user_account.following.boards.get>[0],
) {
  return {
    queryKey: getUserAccountFollowingBoardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.following.boards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user_account.following.boards.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountFollowingBoardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.following.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserAccountFollowingBoardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.following.boards.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.user_account.following>[0]>) {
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
      const { data, error } = await client.user_account
        .following(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.user_account.following>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserAccountWebsitesQueryOptions(
  options?: Parameters<typeof client.user_account.websites.get>[0],
) {
  return {
    queryKey: getUserAccountWebsitesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.websites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user_account.websites.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user_account.websites.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountWebsitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_account.websites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserAccountWebsitesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.websites.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserAccountWebsitesVerificationQueryOptions(
  options?: Parameters<typeof client.user_account.websites.verification.get>[0],
) {
  return {
    queryKey: getUserAccountWebsitesVerificationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user_account.websites.verification.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.user_account.websites.verification.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserAccountWebsitesVerificationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getUserAccountWebsitesVerificationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user_account.websites.verification.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUsernameInterestsFollowQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['interests']['follow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}/interests/follow', toValue(params), keyArgs] as const
}

export function getUsersUsernameInterestsFollowQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['interests']['follow']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUsernameInterestsFollowQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .interests.follow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['interests']['follow']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUsernameInterestsFollowQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUsernameInterestsFollowQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .interests.follow.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
