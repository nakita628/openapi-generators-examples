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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getPlatformKey() {
  return ['platform'] as const
}

export function getPublicKey() {
  return ['public'] as const
}

export function getSurveyKey() {
  return ['survey'] as const
}

export function getPostPlatformApiV1AccountsMutationKey() {
  return ['platform', '/platform/api/v1/accounts', 'POST'] as const
}

export function getPostPlatformApiV1AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.api.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.api.v1.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.api.v1.accounts.post>[0]
      options?: Parameters<typeof client.platform.api.v1.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformApiV1AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformApiV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.api.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.api.v1.accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.platform.api.v1.accounts.post>[0]
          options?: Parameters<typeof client.platform.api.v1.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlatformApiV1AccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlatformApiV1AccountsAccountIdQueryKey(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
) {
  return ['platform', '/platform/api/v1/accounts/{account_id}', params] as const
}

export function getPlatformApiV1AccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformApiV1AccountsAccountIdQueryKey>
  >({
    queryKey: getPlatformApiV1AccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.api.v1
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformApiV1AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1AccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlatformApiV1AccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformApiV1AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1AccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformApiV1AccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePlatformApiV1AccountsAccountIdMutationKey() {
  return ['platform', '/platform/api/v1/accounts/{account_id}', 'DELETE'] as const
}

export function getDeletePlatformApiV1AccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.platform.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlatformApiV1AccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlatformApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlatformApiV1AccountsAccountIdMutationOptions<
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

export function getPatchPlatformApiV1AccountsAccountIdMutationKey() {
  return ['platform', '/platform/api/v1/accounts/{account_id}', 'PATCH'] as const
}

export function getPatchPlatformApiV1AccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.platform.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPlatformApiV1AccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPlatformApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.platform.api.v1.accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPlatformApiV1AccountsAccountIdMutationOptions<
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

export function getPlatformApiV1AccountsAccountIdAccountUsersQueryKey(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
) {
  return ['platform', '/platform/api/v1/accounts/{account_id}/account_users', params] as const
}

export function getPlatformApiV1AccountsAccountIdAccountUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformApiV1AccountsAccountIdAccountUsersQueryKey>
  >({
    queryKey: getPlatformApiV1AccountsAccountIdAccountUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.api.v1
        .accounts(params)
        .account_users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformApiV1AccountsAccountIdAccountUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1AccountsAccountIdAccountUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlatformApiV1AccountsAccountIdAccountUsersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformApiV1AccountsAccountIdAccountUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1AccountsAccountIdAccountUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.platform.api.v1.accounts>['account_users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformApiV1AccountsAccountIdAccountUsersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPlatformApiV1AccountsAccountIdAccountUsersMutationKey() {
  return ['platform', '/platform/api/v1/accounts/{account_id}/account_users', 'POST'] as const
}

export function getPostPlatformApiV1AccountsAccountIdAccountUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.platform.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformApiV1AccountsAccountIdAccountUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1
        .accounts(params)
        .account_users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformApiV1AccountsAccountIdAccountUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.platform.api.v1.accounts>['account_users']['post']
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
  const mutationDefaults = getPostPlatformApiV1AccountsAccountIdAccountUsersMutationOptions<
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

export function getDeletePlatformApiV1AccountsAccountIdAccountUsersMutationKey() {
  return ['platform', '/platform/api/v1/accounts/{account_id}/account_users', 'DELETE'] as const
}

export function getDeletePlatformApiV1AccountsAccountIdAccountUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.platform.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlatformApiV1AccountsAccountIdAccountUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1
        .accounts(params)
        .account_users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlatformApiV1AccountsAccountIdAccountUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.platform.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.platform.api.v1.accounts>['account_users']['delete']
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
  const mutationDefaults = getDeletePlatformApiV1AccountsAccountIdAccountUsersMutationOptions<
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

export function getPlatformApiV1AgentBotsQueryKey() {
  return ['platform', '/platform/api/v1/agent_bots'] as const
}

export function getPlatformApiV1AgentBotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.platform.api.v1.agent_bots.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformApiV1AgentBotsQueryKey>
  >({
    queryKey: getPlatformApiV1AgentBotsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.api.v1.agent_bots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformApiV1AgentBots<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1AgentBotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.api.v1.agent_bots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlatformApiV1AgentBotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlatformApiV1AgentBots<
  TData = Extract<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1AgentBotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.api.v1.agent_bots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlatformApiV1AgentBotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPlatformApiV1AgentBotsMutationKey() {
  return ['platform', '/platform/api/v1/agent_bots', 'POST'] as const
}

export function getPostPlatformApiV1AgentBotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.platform.api.v1.agent_bots.post>[0]
      options?: Parameters<typeof client.platform.api.v1.agent_bots.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformApiV1AgentBotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.agent_bots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformApiV1AgentBots<
  TError = Exclude<
    Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.api.v1.agent_bots.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.platform.api.v1.agent_bots.post>[0]
          options?: Parameters<typeof client.platform.api.v1.agent_bots.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlatformApiV1AgentBotsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlatformApiV1AgentBotsIdQueryKey(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
) {
  return ['platform', '/platform/api/v1/agent_bots/{id}', params] as const
}

export function getPlatformApiV1AgentBotsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
  options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformApiV1AgentBotsIdQueryKey>
  >({
    queryKey: getPlatformApiV1AgentBotsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.api.v1
        .agent_bots(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformApiV1AgentBotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1AgentBotsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlatformApiV1AgentBotsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformApiV1AgentBotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1AgentBotsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformApiV1AgentBotsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePlatformApiV1AgentBotsIdMutationKey() {
  return ['platform', '/platform/api/v1/agent_bots/{id}', 'DELETE'] as const
}

export function getDeletePlatformApiV1AgentBotsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.platform.api.v1.agent_bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlatformApiV1AgentBotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.agent_bots(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlatformApiV1AgentBotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlatformApiV1AgentBotsIdMutationOptions<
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

export function getPatchPlatformApiV1AgentBotsIdMutationKey() {
  return ['platform', '/platform/api/v1/agent_bots/{id}', 'PATCH'] as const
}

export function getPatchPlatformApiV1AgentBotsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.platform.api.v1.agent_bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPlatformApiV1AgentBotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.agent_bots(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPlatformApiV1AgentBotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.platform.api.v1.agent_bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.platform.api.v1.agent_bots>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPlatformApiV1AgentBotsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostPlatformApiV1UsersMutationKey() {
  return ['platform', '/platform/api/v1/users', 'POST'] as const
}

export function getPostPlatformApiV1UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.api.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.platform.api.v1.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.platform.api.v1.users.post>[0]
      options?: Parameters<typeof client.platform.api.v1.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformApiV1UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.platform.api.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.platform.api.v1.users.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.platform.api.v1.users.post>[0]
          options?: Parameters<typeof client.platform.api.v1.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlatformApiV1UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlatformApiV1UsersIdQueryKey(
  params: Parameters<typeof client.platform.api.v1.users>[0],
) {
  return ['platform', '/platform/api/v1/users/{id}', params] as const
}

export function getPlatformApiV1UsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformApiV1UsersIdQueryKey>
  >({
    queryKey: getPlatformApiV1UsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.api.v1
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformApiV1UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlatformApiV1UsersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformApiV1UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformApiV1UsersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePlatformApiV1UsersIdMutationKey() {
  return ['platform', '/platform/api/v1/users/{id}', 'DELETE'] as const
}

export function getDeletePlatformApiV1UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.platform.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlatformApiV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlatformApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlatformApiV1UsersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchPlatformApiV1UsersIdMutationKey() {
  return ['platform', '/platform/api/v1/users/{id}', 'PATCH'] as const
}

export function getPatchPlatformApiV1UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.platform.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPlatformApiV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPlatformApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPlatformApiV1UsersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPlatformApiV1UsersIdLoginQueryKey(
  params: Parameters<typeof client.platform.api.v1.users>[0],
) {
  return ['platform', '/platform/api/v1/users/{id}/login', params] as const
}

export function getPlatformApiV1UsersIdLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['login']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformApiV1UsersIdLoginQueryKey>
  >({
    queryKey: getPlatformApiV1UsersIdLoginQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.api.v1
        .users(params)
        .login.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlatformApiV1UsersIdLogin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1UsersIdLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlatformApiV1UsersIdLoginQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlatformApiV1UsersIdLogin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['login']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlatformApiV1UsersIdLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['login']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlatformApiV1UsersIdLoginQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPlatformApiV1UsersIdTokenMutationKey() {
  return ['platform', '/platform/api/v1/users/{id}/token', 'POST'] as const
}

export function getPostPlatformApiV1UsersIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.platform.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['token']['post']>[0]
      options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlatformApiV1UsersIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.platform.api.v1.users(params).token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlatformApiV1UsersIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.platform.api.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.platform.api.v1.users>['token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.platform.api.v1.users>['token']['post']>[0]
          options?: Parameters<ReturnType<typeof client.platform.api.v1.users>['token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlatformApiV1UsersIdTokenMutationOptions<TError, TOnMutateResult>(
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

export function getPublicApiV1InboxesInboxIdentifierQueryKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
) {
  return ['public', '/public/api/v1/inboxes/{inbox_identifier}', params] as const
}

export function getPublicApiV1InboxesInboxIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicApiV1InboxesInboxIdentifierQueryKey>
  >({
    queryKey: getPublicApiV1InboxesInboxIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePublicApiV1InboxesInboxIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicApiV1InboxesInboxIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicApiV1InboxesInboxIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicApiV1InboxesInboxIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsMutationKey() {
  return ['public', '/public/api/v1/inboxes/{inbox_identifier}/contacts', 'POST'] as const
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.public.api.v1.inboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublicApiV1InboxesInboxIdentifierContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublicApiV1InboxesInboxIdentifierContacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.public.api.v1.inboxes>['contacts']['post']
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
  const mutationDefaults = getPostPublicApiV1InboxesInboxIdentifierContactsMutationOptions<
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

export function getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierQueryKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
) {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}',
    params,
    params2,
  ] as const
}

export function getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierQueryKey>
  >({
    queryKey: getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePublicApiV1InboxesInboxIdentifierContactsContactIdentifier<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicApiV1InboxesInboxIdentifierContactsContactIdentifier<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierMutationKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}',
    'PATCH',
  ] as const
}

export function getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['patch']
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
    getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierMutationOptions<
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

export function getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsQueryKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
) {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations',
    params,
    params2,
  ] as const
}

export function getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.public.api.v1.inboxes>['contacts']
          >['conversations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsQueryKey
    >
  >({
    queryKey: getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .conversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.public.api.v1.inboxes>['contacts']
      >['conversations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.public.api.v1.inboxes>['contacts']
      >['conversations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsMutationKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations',
    'POST',
  ] as const
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.public.api.v1.inboxes>['contacts']
          >['conversations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.api.v1.inboxes>['contacts']
        >['conversations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.public.api.v1.inboxes>['contacts']
            >['conversations']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.public.api.v1.inboxes>['contacts']
            >['conversations']['post']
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
    getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsMutationOptions<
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

export function getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdQueryKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
) {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdQueryKey
    >
  >({
    queryKey:
      getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .conversations(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusMutationKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/toggle_status',
    'POST',
  ] as const
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_status']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_status']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_status']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .conversations(params3)
        .toggle_status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_status']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['toggle_status']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['toggle_status']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['toggle_status']['post']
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
    getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusMutationOptions<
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

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingMutationKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/toggle_typing',
    'POST',
  ] as const
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_typing']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['toggle_typing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_typing']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_typing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .conversations(params3)
        .toggle_typing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['toggle_typing']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['toggle_typing']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['toggle_typing']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['toggle_typing']['post']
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
    getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingMutationOptions<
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

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenMutationKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/update_last_seen',
    'POST',
  ] as const
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['update_last_seen']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['update_last_seen']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['update_last_seen']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['update_last_seen']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .conversations(params3)
        .update_last_seen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['update_last_seen']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['update_last_seen']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['update_last_seen']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['update_last_seen']['post']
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
    getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenMutationOptions<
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

export function getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesQueryKey(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
) {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages',
    params,
    params2,
    params3,
  ] as const
}

export function getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
    >['messages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesQueryKey
    >
  >({
    queryKey:
      getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .conversations(params3)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
      >['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
      >['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMutationKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages',
    'POST',
  ] as const
}

export function getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .conversations(params3)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
        >['messages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['messages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']['post']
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
    getPostPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMutationOptions<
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

export function getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdMutationKey() {
  return [
    'public',
    '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages/{message_id}',
    'PATCH',
  ] as const
}

export function getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
    >['messages']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.public.api.v1.inboxes>['contacts']
              >['conversations']
            >['messages']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.v1
        .inboxes(params)
        .contacts(params2)
        .conversations(params3)
        .messages(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
          >['messages']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.public.api.v1.inboxes>[0],
  params2: Parameters<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.public.api.v1.inboxes>['contacts']>['conversations']
    >['messages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                  >['conversations']
                >['messages']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['messages']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.public.api.v1.inboxes>['contacts']
                >['conversations']
              >['messages']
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
    getPatchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSurveyResponsesConversationUuidQueryKey(
  params: Parameters<typeof client.survey.responses>[0],
) {
  return ['survey', '/survey/responses/{conversation_uuid}', params] as const
}

export function getSurveyResponsesConversationUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.survey.responses>[0],
  options?: Parameters<ReturnType<typeof client.survey.responses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSurveyResponsesConversationUuidQueryKey>
  >({
    queryKey: getSurveyResponsesConversationUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.survey
        .responses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSurveyResponsesConversationUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.survey.responses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSurveyResponsesConversationUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.survey.responses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSurveyResponsesConversationUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSurveyResponsesConversationUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.survey.responses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.survey.responses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSurveyResponsesConversationUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.survey.responses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSurveyResponsesConversationUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsAccountIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}', params] as const
}

export function getApiV1AccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV1AccountsAccountIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1AccountsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AccountsAccountIdAuditLogsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/audit_logs', params, keyArgs] as const
}

export function getApiV1AccountsAccountIdAuditLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdAuditLogsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdAuditLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .audit_logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdAuditLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['audit_logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdAuditLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsAccountIdAgentBotsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots', params] as const
}

export function getApiV1AccountsAccountIdAgentBotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdAgentBotsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdAgentBotsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .agent_bots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdAgentBots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAgentBotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdAgentBotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdAgentBots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAgentBotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdAgentBotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdAgentBotsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdAgentBotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdAgentBotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).agent_bots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdAgentBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdAgentBotsMutationOptions<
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

export function getApiV1AccountsAccountIdAgentBotsIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots/{id}', params, params2] as const
}

export function getApiV1AccountsAccountIdAgentBotsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdAgentBotsIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdAgentBotsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .agent_bots(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdAgentBotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAgentBotsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdAgentBotsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdAgentBotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAgentBotsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdAgentBotsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1AccountsAccountIdAgentBotsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdAgentBotsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdAgentBotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .agent_bots(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdAgentBotsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdAgentBotsIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdAgentBotsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/agent_bots/{id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdAgentBotsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdAgentBotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .agent_bots(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdAgentBotsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agent_bots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['agent_bots']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdAgentBotsIdMutationOptions<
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

export function getApiV1AccountsAccountIdAgentsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/agents', params] as const
}

export function getApiV1AccountsAccountIdAgentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdAgentsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdAgentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .agents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdAgentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdAgentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdAgentsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/agents', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdAgentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdAgentsMutationOptions<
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

export function getDeleteApiV1AccountsAccountIdAgentsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/agents/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdAgentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdAgentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .agents(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdAgentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdAgentsIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdAgentsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/agents/{id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdAgentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdAgentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .agents(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdAgentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['agents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['agents']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdAgentsIdMutationOptions<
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

export function getApiV1AccountsAccountIdCannedResponsesQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/canned_responses', params] as const
}

export function getApiV1AccountsAccountIdCannedResponsesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdCannedResponsesQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdCannedResponsesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .canned_responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdCannedResponses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCannedResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdCannedResponsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdCannedResponses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCannedResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdCannedResponsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdCannedResponsesMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/canned_responses', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdCannedResponsesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdCannedResponsesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .canned_responses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdCannedResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['canned_responses']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdCannedResponsesMutationOptions<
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

export function getDeleteApiV1AccountsAccountIdCannedResponsesIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/canned_responses/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdCannedResponsesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdCannedResponsesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .canned_responses(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdCannedResponsesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdCannedResponsesIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdCannedResponsesIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/canned_responses/{id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdCannedResponsesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdCannedResponsesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .canned_responses(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdCannedResponsesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['canned_responses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['canned_responses']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdCannedResponsesIdMutationOptions<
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

export function getApiV1AccountsAccountIdCustomAttributeDefinitionsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_attribute_definitions',
    params,
    keyArgs,
  ] as const
}

export function getApiV1AccountsAccountIdCustomAttributeDefinitionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdCustomAttributeDefinitionsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdCustomAttributeDefinitionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_attribute_definitions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdCustomAttributeDefinitions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCustomAttributeDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1AccountsAccountIdCustomAttributeDefinitionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdCustomAttributeDefinitions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCustomAttributeDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdCustomAttributeDefinitionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdCustomAttributeDefinitionsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/custom_attribute_definitions', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdCustomAttributeDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdCustomAttributeDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_attribute_definitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdCustomAttributeDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdCustomAttributeDefinitionsMutationOptions<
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

export function getApiV1AccountsAccountIdCustomAttributeDefinitionsIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}',
    params,
    params2,
  ] as const
}

export function getApiV1AccountsAccountIdCustomAttributeDefinitionsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdCustomAttributeDefinitionsIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdCustomAttributeDefinitionsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_attribute_definitions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdCustomAttributeDefinitionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCustomAttributeDefinitionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdCustomAttributeDefinitionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdCustomAttributeDefinitionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCustomAttributeDefinitionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdCustomAttributeDefinitionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_attribute_definitions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdCustomAttributeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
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
    getDeleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdCustomAttributeDefinitionsIdMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}',
    'PATCH',
  ] as const
}

export function getPatchApiV1AccountsAccountIdCustomAttributeDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdCustomAttributeDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_attribute_definitions(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdCustomAttributeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['custom_attribute_definitions']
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
    getPatchApiV1AccountsAccountIdCustomAttributeDefinitionsIdMutationOptions<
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

export function getApiV1AccountsAccountIdContactsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/contacts', params, keyArgs] as const
}

export function getApiV1AccountsAccountIdContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdContactsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdContactsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdContactsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdContactsMutationOptions<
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

export function getApiV1AccountsAccountIdContactsIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}', params, params2] as const
}

export function getApiV1AccountsAccountIdContactsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdContactsIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdContactsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdContactsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdContactsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1AccountsAccountIdContactsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}', 'PUT'] as const
}

export function getPutApiV1AccountsAccountIdContactsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AccountsAccountIdContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AccountsAccountIdContactsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['put']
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
  const mutationDefaults = getPutApiV1AccountsAccountIdContactsIdMutationOptions<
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

export function getDeleteApiV1AccountsAccountIdContactsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdContactsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdContactsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdContactsIdMutationOptions<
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

export function getApiV1AccountsAccountIdContactsIdConversationsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/contacts/{id}/conversations',
    params,
    params2,
  ] as const
}

export function getApiV1AccountsAccountIdContactsIdConversationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdContactsIdConversationsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdContactsIdConversationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts(params2)
        .conversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdContactsIdConversations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['contacts']
              >['conversations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsIdConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdContactsIdConversationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdContactsIdConversations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['contacts']
              >['conversations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsIdConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['conversations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdContactsIdConversationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsAccountIdContactsIdLabelsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}/labels', params, params2] as const
}

export function getApiV1AccountsAccountIdContactsIdLabelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdContactsIdLabelsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdContactsIdLabelsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts(params2)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdContactsIdLabels<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdContactsIdLabelsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdContactsIdLabels<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdContactsIdLabelsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdContactsIdLabelsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}/labels', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdContactsIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdContactsIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts(params2)
        .labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdContactsIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['labels']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdContactsIdLabelsMutationOptions<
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

export function getApiV1AccountsAccountIdContactsSearchQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/contacts/search', params, keyArgs] as const
}

export function getApiV1AccountsAccountIdContactsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdContactsSearchQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdContactsSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts.search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdContactsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdContactsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdContactsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdContactsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdContactsFilterMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/filter', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdContactsFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdContactsFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts.filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdContactsFilter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['contacts']['filter']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdContactsFilterMutationOptions<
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

export function getPostApiV1AccountsAccountIdContactsIdContactInboxesMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/contacts/{id}/contact_inboxes', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdContactsIdContactInboxesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['contact_inboxes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['contacts']
          >['contact_inboxes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['contact_inboxes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['contact_inboxes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdContactsIdContactInboxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts(params2)
        .contact_inboxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdContactsIdContactInboxes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['contact_inboxes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['contacts']
              >['contact_inboxes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['contact_inboxes']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['contacts']
            >['contact_inboxes']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdContactsIdContactInboxesMutationOptions<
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

export function getApiV1AccountsAccountIdContactsIdContactableInboxesQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/contacts/{id}/contactable_inboxes',
    params,
    params2,
  ] as const
}

export function getApiV1AccountsAccountIdContactsIdContactableInboxesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['contacts']
        >['contactable_inboxes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['contacts']
        >['contactable_inboxes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['contacts']>['contactable_inboxes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['contacts']
          >['contactable_inboxes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdContactsIdContactableInboxesQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdContactsIdContactableInboxesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .contacts(params2)
        .contactable_inboxes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdContactsIdContactableInboxes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['contacts']
        >['contactable_inboxes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['contacts']
        >['contactable_inboxes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['contacts']
              >['contactable_inboxes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsIdContactableInboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.accounts>['contacts']
      >['contactable_inboxes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdContactsIdContactableInboxesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdContactsIdContactableInboxes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['contacts']
        >['contactable_inboxes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['contacts']
        >['contactable_inboxes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['contacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['contacts']
              >['contactable_inboxes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdContactsIdContactableInboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.accounts>['contacts']
      >['contactable_inboxes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdContactsIdContactableInboxesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdDataExportsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/data_exports', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdDataExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdDataExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).data_exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdDataExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['data_exports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdDataExportsMutationOptions<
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

export function getPostApiV1AccountsAccountIdActionsContactMergeMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/actions/contact_merge', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdActionsContactMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdActionsContactMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .actions.contact_merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdActionsContactMerge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['actions']['contact_merge']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdActionsContactMergeMutationOptions<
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

export function getApiV1AccountsAccountIdAutomationRulesQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/automation_rules', params, keyArgs] as const
}

export function getApiV1AccountsAccountIdAutomationRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdAutomationRulesQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdAutomationRulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .automation_rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdAutomationRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAutomationRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdAutomationRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdAutomationRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAutomationRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdAutomationRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdAutomationRulesMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/automation_rules', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdAutomationRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdAutomationRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .automation_rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdAutomationRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['automation_rules']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdAutomationRulesMutationOptions<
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

export function getApiV1AccountsAccountIdAutomationRulesIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/automation_rules/{id}', params, params2] as const
}

export function getApiV1AccountsAccountIdAutomationRulesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdAutomationRulesIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdAutomationRulesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .automation_rules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdAutomationRulesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAutomationRulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdAutomationRulesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdAutomationRulesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdAutomationRulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdAutomationRulesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1AccountsAccountIdAutomationRulesIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/automation_rules/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdAutomationRulesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdAutomationRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .automation_rules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdAutomationRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdAutomationRulesIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdAutomationRulesIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/automation_rules/{id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdAutomationRulesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdAutomationRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .automation_rules(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdAutomationRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['automation_rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['automation_rules']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdAutomationRulesIdMutationOptions<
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

export function getApiV1AccountsAccountIdPortalsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/portals', params] as const
}

export function getApiV1AccountsAccountIdPortalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdPortalsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdPortalsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .portals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdPortals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdPortalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdPortalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdPortals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdPortalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdPortalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdPortalsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/portals', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdPortalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdPortalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).portals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdPortals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdPortalsMutationOptions<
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

export function getApiV1AccountsAccountIdPortalsPortalSlugQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/portals/{portal_slug}', params, params2] as const
}

export function getApiV1AccountsAccountIdPortalsPortalSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdPortalsPortalSlugQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdPortalsPortalSlugQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .portals(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdPortalsPortalSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdPortalsPortalSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdPortalsPortalSlugQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdPortalsPortalSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdPortalsPortalSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdPortalsPortalSlugQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV1AccountsAccountIdPortalsPortalSlugMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/portals/{portal_slug}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdPortalsPortalSlugMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdPortalsPortalSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .portals(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdPortalsPortalSlug<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdPortalsPortalSlugMutationOptions<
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

export function getPostApiV1AccountsAccountIdPortalsPortalSlugCategoriesMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/portals/{portal_slug}/categories', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdPortalsPortalSlugCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdPortalsPortalSlugCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .portals(params2)
        .categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdPortalsPortalSlugCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['categories']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdPortalsPortalSlugCategoriesMutationOptions<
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

export function getPostApiV1AccountsAccountIdPortalsPortalSlugArticlesMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/portals/{portal_slug}/articles', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdPortalsPortalSlugArticlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdPortalsPortalSlugArticlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .portals(params2)
        .articles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdPortalsPortalSlugArticles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['portals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['portals']>['articles']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdPortalsPortalSlugArticlesMutationOptions<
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

export function getApiV1AccountsAccountIdConversationsMetaQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/conversations/meta', params, keyArgs] as const
}

export function getApiV1AccountsAccountIdConversationsMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdConversationsMetaQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdConversationsMetaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations.meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdConversationsMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdConversationsMetaQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdConversationsMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['conversations']['meta']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdConversationsMetaQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsAccountIdConversationsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/conversations', params, keyArgs] as const
}

export function getApiV1AccountsAccountIdConversationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdConversationsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdConversationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdConversations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdConversationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdConversations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdConversationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdConversationsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/conversations', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdConversationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['conversations']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdConversationsMutationOptions<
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

export function getPostApiV1AccountsAccountIdConversationsFilterMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/conversations/filter', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdConversationsFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdConversationsFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations.filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsFilter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['conversations']['filter']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdConversationsFilterMutationOptions<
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

export function getApiV1AccountsAccountIdConversationsConversationIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}',
    params,
    params2,
  ] as const
}

export function getApiV1AccountsAccountIdConversationsConversationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdConversationsConversationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdConversationsConversationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdConversationsConversationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdConversationsConversationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdConversationsConversationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV1AccountsAccountIdConversationsConversationIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/conversations/{conversation_id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdConversationsConversationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdConversationsConversationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdConversationsConversationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdConversationsConversationIdMutationOptions<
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

export function getPostApiV1AccountsAccountIdConversationsConversationIdToggleStatusMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_status',
    'POST',
  ] as const
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdToggleStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_status']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_status']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_status']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdConversationsConversationIdToggleStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .toggle_status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdToggleStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_status']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['toggle_status']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_status']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_status']['post']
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
    getPostApiV1AccountsAccountIdConversationsConversationIdToggleStatusMutationOptions<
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

export function getPostApiV1AccountsAccountIdConversationsConversationIdTogglePriorityMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_priority',
    'POST',
  ] as const
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdTogglePriorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_priority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_priority']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_priority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1AccountsAccountIdConversationsConversationIdTogglePriorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .toggle_priority.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdTogglePriority<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['toggle_priority']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_priority']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_priority']['post']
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
    getPostApiV1AccountsAccountIdConversationsConversationIdTogglePriorityMutationOptions<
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

export function getPostApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_typing_status',
    'POST',
  ] as const
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_typing_status']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['toggle_typing_status']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_typing_status']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_typing_status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .toggle_typing_status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['toggle_typing_status']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['toggle_typing_status']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_typing_status']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['toggle_typing_status']['post']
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
    getPostApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusMutationOptions<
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

export function getPostApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/update_last_seen',
    'POST',
  ] as const
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['update_last_seen']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['update_last_seen']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['update_last_seen']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['update_last_seen']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .update_last_seen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeen<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['update_last_seen']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['update_last_seen']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['update_last_seen']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['update_last_seen']['post']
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
    getPostApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenMutationOptions<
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

export function getPostApiV1AccountsAccountIdConversationsConversationIdCustomAttributesMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/custom_attributes',
    'POST',
  ] as const
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdCustomAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['custom_attributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['custom_attributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['custom_attributes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['custom_attributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1AccountsAccountIdConversationsConversationIdCustomAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .custom_attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdCustomAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['custom_attributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['custom_attributes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['custom_attributes']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['custom_attributes']['post']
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
    getPostApiV1AccountsAccountIdConversationsConversationIdCustomAttributesMutationOptions<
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

export function getPostApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/destroy_custom_attributes',
    'POST',
  ] as const
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['destroy_custom_attributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['destroy_custom_attributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['destroy_custom_attributes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['destroy_custom_attributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .destroy_custom_attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['destroy_custom_attributes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['destroy_custom_attributes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['destroy_custom_attributes']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['destroy_custom_attributes']['post']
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
    getPostApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesMutationOptions<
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

export function getPostApiV1AccountsAccountIdConversationsConversationIdAssignmentsMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/assignments',
    'POST',
  ] as const
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['assignments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['assignments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['assignments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['assignments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdConversationsConversationIdAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .assignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['assignments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['assignments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['assignments']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['assignments']['post']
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
    getPostApiV1AccountsAccountIdConversationsConversationIdAssignmentsMutationOptions<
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

export function getApiV1AccountsAccountIdConversationsConversationIdLabelsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/labels',
    params,
    params2,
  ] as const
}

export function getApiV1AccountsAccountIdConversationsConversationIdLabelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdLabelsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdConversationsConversationIdLabelsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdConversationsConversationIdLabels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['labels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdConversationsConversationIdLabelsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdConversationsConversationIdLabels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['labels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdConversationsConversationIdLabelsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdLabelsMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/labels',
    'POST',
  ] as const
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdConversationsConversationIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['labels']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['labels']['post']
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
    getPostApiV1AccountsAccountIdConversationsConversationIdLabelsMutationOptions<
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

export function getApiV1AccountsAccountIdConversationsConversationIdReportingEventsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/reporting_events',
    params,
    params2,
  ] as const
}

export function getApiV1AccountsAccountIdConversationsConversationIdReportingEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['reporting_events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['reporting_events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.accounts>['conversations']
    >['reporting_events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['conversations']
          >['reporting_events']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdReportingEventsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdConversationsConversationIdReportingEventsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .reporting_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdConversationsConversationIdReportingEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['reporting_events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['reporting_events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['reporting_events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1AccountsAccountIdConversationsConversationIdReportingEventsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.accounts>['conversations']
      >['reporting_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdConversationsConversationIdReportingEventsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdConversationsConversationIdReportingEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['reporting_events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.accounts>['conversations']
        >['reporting_events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['reporting_events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV1AccountsAccountIdConversationsConversationIdReportingEventsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.accounts>['conversations']
      >['reporting_events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdConversationsConversationIdReportingEventsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsAccountIdBrandedEmailLayoutQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/branded_email_layout', params] as const
}

export function getApiV1AccountsAccountIdBrandedEmailLayoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdBrandedEmailLayoutQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdBrandedEmailLayoutQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .branded_email_layout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdBrandedEmailLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdBrandedEmailLayoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdBrandedEmailLayoutQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdBrandedEmailLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdBrandedEmailLayoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdBrandedEmailLayoutQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV1AccountsAccountIdBrandedEmailLayoutMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/branded_email_layout', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdBrandedEmailLayoutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdBrandedEmailLayoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .branded_email_layout.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdBrandedEmailLayout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['branded_email_layout']['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdBrandedEmailLayoutMutationOptions<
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

export function getApiV1AccountsAccountIdInboxesQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/inboxes', params] as const
}

export function getApiV1AccountsAccountIdInboxesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdInboxesQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdInboxesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .inboxes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdInboxes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdInboxesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdInboxes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdInboxesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdInboxesMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/inboxes', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdInboxesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdInboxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).inboxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdInboxes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdInboxesMutationOptions<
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

export function getApiV1AccountsAccountIdInboxesIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/inboxes/{id}', params, params2] as const
}

export function getApiV1AccountsAccountIdInboxesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdInboxesIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdInboxesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .inboxes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdInboxesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdInboxesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdInboxesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdInboxesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV1AccountsAccountIdInboxesIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/inboxes/{id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdInboxesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdInboxesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .inboxes(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdInboxesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdInboxesIdMutationOptions<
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

export function getApiV1AccountsAccountIdInboxesIdMessageTemplatesQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/accounts/{account_id}/inboxes/{id}/message_templates',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1AccountsAccountIdInboxesIdMessageTemplatesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.accounts>['inboxes']
          >['message_templates']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdInboxesIdMessageTemplatesQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdInboxesIdMessageTemplatesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .inboxes(params2)
        .message_templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdInboxesIdMessageTemplates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['inboxes']
              >['message_templates']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxesIdMessageTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdInboxesIdMessageTemplatesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdInboxesIdMessageTemplates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['inboxes']
              >['message_templates']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxesIdMessageTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['message_templates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdInboxesIdMessageTemplatesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsAccountIdInboxesIdAgentBotQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/inboxes/{id}/agent_bot', params, params2] as const
}

export function getApiV1AccountsAccountIdInboxesIdAgentBotQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdInboxesIdAgentBotQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdInboxesIdAgentBotQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .inboxes(params2)
        .agent_bot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdInboxesIdAgentBot<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxesIdAgentBotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdInboxesIdAgentBotQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdInboxesIdAgentBot<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxesIdAgentBotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['agent_bot']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdInboxesIdAgentBotQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdInboxesIdSetAgentBotMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/inboxes/{id}/set_agent_bot', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdInboxesIdSetAgentBotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdInboxesIdSetAgentBotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .inboxes(params2)
        .set_agent_bot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdInboxesIdSetAgentBot<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['inboxes']>['set_agent_bot']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inboxes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['inboxes']
              >['set_agent_bot']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['inboxes']
            >['set_agent_bot']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['inboxes']
            >['set_agent_bot']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdInboxesIdSetAgentBotMutationOptions<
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

export function getApiV1AccountsAccountIdInboxMembersInboxIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/inbox_members/{inbox_id}', params, params2] as const
}

export function getApiV1AccountsAccountIdInboxMembersInboxIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdInboxMembersInboxIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdInboxMembersInboxIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .inbox_members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdInboxMembersInboxId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxMembersInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdInboxMembersInboxIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdInboxMembersInboxId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdInboxMembersInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdInboxMembersInboxIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdInboxMembersMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/inbox_members', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdInboxMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdInboxMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).inbox_members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdInboxMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['inbox_members']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdInboxMembersMutationOptions<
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

export function getDeleteApiV1AccountsAccountIdInboxMembersMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/inbox_members', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdInboxMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdInboxMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .inbox_members.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdInboxMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['inbox_members']['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdInboxMembersMutationOptions<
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

export function getPatchApiV1AccountsAccountIdInboxMembersMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/inbox_members', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdInboxMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdInboxMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .inbox_members.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdInboxMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['inbox_members']['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdInboxMembersMutationOptions<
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

export function getApiV1AccountsAccountIdLabelsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/labels', params] as const
}

export function getApiV1AccountsAccountIdLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdLabelsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdLabelsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/labels', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdLabelsMutationOptions<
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

export function getApiV1AccountsAccountIdLabelsIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/labels/{id}', params, params2] as const
}

export function getApiV1AccountsAccountIdLabelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdLabelsIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdLabelsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .labels(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdLabelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdLabelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdLabelsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdLabelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdLabelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdLabelsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1AccountsAccountIdLabelsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/labels/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .labels(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdLabelsIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdLabelsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/labels/{id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .labels(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['labels']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdLabelsIdMutationOptions<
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

export function getApiV1AccountsAccountIdConversationsConversationIdMessagesQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1AccountsAccountIdConversationsConversationIdMessagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdMessagesQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdConversationsConversationIdMessagesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdConversationsConversationIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdConversationsConversationIdMessagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdConversationsConversationIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdConversationsConversationIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdConversationsConversationIdMessagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdMessagesMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages',
    'POST',
  ] as const
}

export function getPostApiV1AccountsAccountIdConversationsConversationIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdConversationsConversationIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['conversations']
              >['messages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['messages']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.accounts>['conversations']
            >['messages']['post']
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
    getPostApiV1AccountsAccountIdConversationsConversationIdMessagesMutationOptions<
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

export function getDeleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages/{message_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .messages(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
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
    getDeleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages/{message_id}',
    'PATCH',
  ] as const
}

export function getPatchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .conversations(params2)
        .messages(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['conversations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['conversations']>['messages']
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
    getPatchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdMutationOptions<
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

export function getApiV1AccountsAccountIdIntegrationsAppsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/integrations/apps', params] as const
}

export function getApiV1AccountsAccountIdIntegrationsAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdIntegrationsAppsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdIntegrationsAppsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .integrations.apps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdIntegrationsApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdIntegrationsAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdIntegrationsAppsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdIntegrationsApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdIntegrationsAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.accounts>['integrations']['apps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdIntegrationsAppsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdIntegrationsHooksMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/integrations/hooks', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdIntegrationsHooksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdIntegrationsHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .integrations.hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdIntegrationsHooks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdIntegrationsHooksMutationOptions<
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

export function getDeleteApiV1AccountsAccountIdIntegrationsHooksHookIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/integrations/hooks/{hook_id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdIntegrationsHooksHookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdIntegrationsHooksHookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .integrations.hooks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdIntegrationsHooksHookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdIntegrationsHooksHookIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdIntegrationsHooksHookIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/integrations/hooks/{hook_id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdIntegrationsHooksHookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdIntegrationsHooksHookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .integrations.hooks(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdIntegrationsHooksHookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['integrations']['hooks']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdIntegrationsHooksHookIdMutationOptions<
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

export function getApiV1ProfileQueryKey() {
  return ['api', '/api/v1/profile'] as const
}

export function getApiV1ProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ProfileQueryKey>
  >({
    queryKey: getApiV1ProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Profile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Profile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1ProfileMutationKey() {
  return ['api', '/api/v1/profile', 'PUT'] as const
}

export function getPutApiV1ProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.profile.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.profile.put>[0]
      options?: Parameters<typeof client.api.v1.profile.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1Profile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.profile.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.profile.put>[0]
          options?: Parameters<typeof client.api.v1.profile.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1ProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AccountsAccountIdTeamsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/teams', params] as const
}

export function getApiV1AccountsAccountIdTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdTeamsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdTeamsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdTeamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdTeamsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdTeamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdTeams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdTeamsMutationOptions<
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

export function getApiV1AccountsAccountIdTeamsTeamIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}', params, params2] as const
}

export function getApiV1AccountsAccountIdTeamsTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdTeamsTeamIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdTeamsTeamIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .teams(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdTeamsTeamIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdTeamsTeamIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1AccountsAccountIdTeamsTeamIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdTeamsTeamIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdTeamsTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .teams(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdTeamsTeamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdTeamsTeamIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdTeamsTeamIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdTeamsTeamIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdTeamsTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .teams(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdTeamsTeamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdTeamsTeamIdMutationOptions<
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

export function getApiV1AccountsAccountIdTeamsTeamIdTeamMembersQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/teams/{team_id}/team_members',
    params,
    params2,
  ] as const
}

export function getApiV1AccountsAccountIdTeamsTeamIdTeamMembersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdTeamsTeamIdTeamMembersQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdTeamsTeamIdTeamMembersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .teams(params2)
        .team_members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdTeamsTeamIdTeamMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdTeamsTeamIdTeamMembersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdTeamsTeamIdTeamMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdTeamsTeamIdTeamMembersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}/team_members', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .teams(params2)
        .team_members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationOptions<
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

export function getDeleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}/team_members', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .teams(params2)
        .team_members.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['teams']
              >['team_members']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationOptions<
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

export function getPatchApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/teams/{team_id}/team_members', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .teams(params2)
        .team_members.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdTeamsTeamIdTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['teams']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.accounts>['teams']
              >['team_members']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['teams']>['team_members']['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdTeamsTeamIdTeamMembersMutationOptions<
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

export function getApiV1AccountsAccountIdCustomFiltersQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/custom_filters', params] as const
}

export function getApiV1AccountsAccountIdCustomFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdCustomFiltersQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdCustomFiltersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdCustomFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCustomFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdCustomFiltersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdCustomFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCustomFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdCustomFiltersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdCustomFiltersMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/custom_filters', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdCustomFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdCustomFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdCustomFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.accounts>['custom_filters']['post']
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
  const mutationDefaults = getPostApiV1AccountsAccountIdCustomFiltersMutationOptions<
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

export function getApiV1AccountsAccountIdCustomFiltersCustomFilterIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
) {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}',
    params,
    params2,
  ] as const
}

export function getApiV1AccountsAccountIdCustomFiltersCustomFilterIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdCustomFiltersCustomFilterIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdCustomFiltersCustomFilterIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_filters(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdCustomFiltersCustomFilterId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCustomFiltersCustomFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdCustomFiltersCustomFilterIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdCustomFiltersCustomFilterId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCustomFiltersCustomFilterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdCustomFiltersCustomFilterIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_filters(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdCustomFiltersCustomFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['delete']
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
    getDeleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdCustomFiltersCustomFilterIdMutationKey() {
  return [
    'api',
    '/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}',
    'PATCH',
  ] as const
}

export function getPatchApiV1AccountsAccountIdCustomFiltersCustomFilterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdCustomFiltersCustomFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .custom_filters(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdCustomFiltersCustomFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['custom_filters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['custom_filters']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdCustomFiltersCustomFilterIdMutationOptions<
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

export function getApiV1AccountsAccountIdWebhooksQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/webhooks', params] as const
}

export function getApiV1AccountsAccountIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdWebhooksQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdWebhooksMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/webhooks', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdWebhooksMutationOptions<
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

export function getDeleteApiV1AccountsAccountIdWebhooksWebhookIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .webhooks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdWebhooksWebhookIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdWebhooksWebhookIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/webhooks/{webhook_id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .webhooks(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['webhooks']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdWebhooksWebhookIdMutationOptions<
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

export function getApiV1AccountsAccountIdReportingEventsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/accounts/{account_id}/reporting_events', params, keyArgs] as const
}

export function getApiV1AccountsAccountIdReportingEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdReportingEventsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdReportingEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .reporting_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdReportingEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdReportingEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdReportingEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdReportingEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdReportingEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['reporting_events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdReportingEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdReportsQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports', params] as const
}

export function getApiV2AccountsAccountIdReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdReportsQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdReportsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdReportsSummaryQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports/summary', params] as const
}

export function getApiV2AccountsAccountIdReportsSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdReportsSummaryQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdReportsSummaryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .reports.summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdReportsSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdReportsSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdReportsSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['reports']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdReportsSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdReportsConversationsQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports/conversations', params] as const
}

export function getApiV2AccountsAccountIdReportsConversationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdReportsConversationsQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdReportsConversationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .reports.conversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdReportsConversations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdReportsConversationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdReportsConversations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdReportsConversationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdReportsConversationsIndexQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports/conversations/', params] as const
}

export function getApiV2AccountsAccountIdReportsConversationsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdReportsConversationsIndexQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdReportsConversationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .reports.conversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdReportsConversationsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsConversationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdReportsConversationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdReportsConversationsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsConversationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['conversations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdReportsConversationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdSummaryReportsChannelQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/summary_reports/channel', params] as const
}

export function getApiV2AccountsAccountIdSummaryReportsChannelQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsChannelQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdSummaryReportsChannelQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .summary_reports.channel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdSummaryReportsChannel<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsChannelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdSummaryReportsChannelQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdSummaryReportsChannel<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsChannelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['channel']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdSummaryReportsChannelQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdSummaryReportsInboxQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/summary_reports/inbox', params] as const
}

export function getApiV2AccountsAccountIdSummaryReportsInboxQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsInboxQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdSummaryReportsInboxQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .summary_reports.inbox.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdSummaryReportsInbox<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdSummaryReportsInboxQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdSummaryReportsInbox<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['inbox']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdSummaryReportsInboxQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdSummaryReportsAgentQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/summary_reports/agent', params] as const
}

export function getApiV2AccountsAccountIdSummaryReportsAgentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsAgentQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdSummaryReportsAgentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .summary_reports.agent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdSummaryReportsAgent<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdSummaryReportsAgentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdSummaryReportsAgent<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsAgentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['agent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdSummaryReportsAgentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdSummaryReportsTeamQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/summary_reports/team', params] as const
}

export function getApiV2AccountsAccountIdSummaryReportsTeamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsTeamQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdSummaryReportsTeamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .summary_reports.team.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdSummaryReportsTeam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdSummaryReportsTeamQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdSummaryReportsTeam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdSummaryReportsTeamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['summary_reports']['team']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdSummaryReportsTeamQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return [
    'api',
    '/api/v2/accounts/{account_id}/reports/first_response_time_distribution',
    params,
  ] as const
}

export function getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v2.accounts
        >['reports']['first_response_time_distribution']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v2.accounts
        >['reports']['first_response_time_distribution']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.accounts>['reports']['first_response_time_distribution']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.v2.accounts
          >['reports']['first_response_time_distribution']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .reports.first_response_time_distribution.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdReportsFirstResponseTimeDistribution<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v2.accounts
        >['reports']['first_response_time_distribution']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v2.accounts
        >['reports']['first_response_time_distribution']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.v2.accounts
              >['reports']['first_response_time_distribution']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.api.v2.accounts
      >['reports']['first_response_time_distribution']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdReportsFirstResponseTimeDistribution<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v2.accounts
        >['reports']['first_response_time_distribution']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v2.accounts
        >['reports']['first_response_time_distribution']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.v2.accounts
              >['reports']['first_response_time_distribution']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.api.v2.accounts
      >['reports']['first_response_time_distribution']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdReportsInboxLabelMatrixQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{account_id}/reports/inbox_label_matrix', params] as const
}

export function getApiV2AccountsAccountIdReportsInboxLabelMatrixQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdReportsInboxLabelMatrixQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdReportsInboxLabelMatrixQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .reports.inbox_label_matrix.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdReportsInboxLabelMatrix<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsInboxLabelMatrixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsAccountIdReportsInboxLabelMatrixQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdReportsInboxLabelMatrix<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsInboxLabelMatrixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['inbox_label_matrix']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdReportsInboxLabelMatrixQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsAccountIdReportsOutgoingMessagesCountQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options: Parameters<
    ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/accounts/{account_id}/reports/outgoing_messages_count',
    params,
    keyArgs,
  ] as const
}

export function getApiV2AccountsAccountIdReportsOutgoingMessagesCountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options: Parameters<
    ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsAccountIdReportsOutgoingMessagesCountQueryKey>
  >({
    queryKey: getApiV2AccountsAccountIdReportsOutgoingMessagesCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .reports.outgoing_messages_count.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsAccountIdReportsOutgoingMessagesCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsOutgoingMessagesCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2AccountsAccountIdReportsOutgoingMessagesCountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsAccountIdReportsOutgoingMessagesCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsAccountIdReportsOutgoingMessagesCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v2.accounts>['reports']['outgoing_messages_count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2AccountsAccountIdReportsOutgoingMessagesCountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountsAccountIdConversationsConversationIdMessagesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['conversations']>[0],
) {
  return [
    'accounts',
    '/accounts/{account_id}/conversations/{conversation_id}/messages',
    params,
    params2,
  ] as const
}

export function getAccountsAccountIdConversationsConversationIdMessagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['conversations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdConversationsConversationIdMessagesQueryKey>
  >({
    queryKey: getAccountsAccountIdConversationsConversationIdMessagesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .conversations(params2)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdConversationsConversationIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdConversationsConversationIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdConversationsConversationIdMessagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdConversationsConversationIdMessages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['conversations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdConversationsConversationIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['conversations']>['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdConversationsConversationIdMessagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1AccountsAccountIdCampaignsQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/campaigns', params] as const
}

export function getApiV1AccountsAccountIdCampaignsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdCampaignsQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdCampaignsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .campaigns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdCampaignsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdCampaignsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1AccountsAccountIdCampaignsMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/campaigns', 'POST'] as const
}

export function getPostApiV1AccountsAccountIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AccountsAccountIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.accounts(params).campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AccountsAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AccountsAccountIdCampaignsMutationOptions<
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

export function getApiV1AccountsAccountIdCampaignsIdQueryKey(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
) {
  return ['api', '/api/v1/accounts/{account_id}/campaigns/{id}', params, params2] as const
}

export function getApiV1AccountsAccountIdCampaignsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AccountsAccountIdCampaignsIdQueryKey>
  >({
    queryKey: getApiV1AccountsAccountIdCampaignsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .campaigns(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AccountsAccountIdCampaignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCampaignsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1AccountsAccountIdCampaignsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1AccountsAccountIdCampaignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AccountsAccountIdCampaignsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1AccountsAccountIdCampaignsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1AccountsAccountIdCampaignsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/campaigns/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AccountsAccountIdCampaignsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AccountsAccountIdCampaignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .campaigns(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AccountsAccountIdCampaignsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['delete']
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
  const mutationDefaults = getDeleteApiV1AccountsAccountIdCampaignsIdMutationOptions<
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

export function getPatchApiV1AccountsAccountIdCampaignsIdMutationKey() {
  return ['api', '/api/v1/accounts/{account_id}/campaigns/{id}', 'PATCH'] as const
}

export function getPatchApiV1AccountsAccountIdCampaignsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AccountsAccountIdCampaignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .accounts(params)
        .campaigns(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AccountsAccountIdCampaignsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.accounts>['campaigns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.accounts>['campaigns']>['patch']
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
  const mutationDefaults = getPatchApiV1AccountsAccountIdCampaignsIdMutationOptions<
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
