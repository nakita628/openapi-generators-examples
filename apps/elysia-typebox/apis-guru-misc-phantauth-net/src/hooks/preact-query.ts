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

export function getClientKey() {
  return ['client'] as const
}

export function getDomainKey() {
  return ['domain'] as const
}

export function getFleetKey() {
  return ['fleet'] as const
}

export function getTeamKey() {
  return ['team'] as const
}

export function getTenantKey() {
  return ['tenant'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostClientMutationKey() {
  return ['client', '/client', 'POST'] as const
}

export function getPostClientMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.client.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.client.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.client.post>[0]
      options?: Parameters<typeof client.client.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClient<
  TError = Exclude<Awaited<ReturnType<typeof client.client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.client.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.client.post>[0]
          options?: Parameters<typeof client.client.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClientClientIdQueryKey(params: Parameters<typeof client.client>[0]) {
  return ['client', '/client/{client_id}', params] as const
}

export function getClientClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.client>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.client>[0],
  options?: Parameters<ReturnType<typeof client.client>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientClientIdQueryKey>
  >({
    queryKey: getClientClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .client(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClientClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.client>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.client>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClientClientIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClientClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.client>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.client>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClientClientIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClientClientIdTokenKindQueryKey(
  params: Parameters<typeof client.client>[0],
  params2: Parameters<ReturnType<typeof client.client>['token']>[0],
) {
  return ['client', '/client/{client_id}/token/{kind}', params, params2] as const
}

export function getClientClientIdTokenKindQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.client>[0],
  params2: Parameters<ReturnType<typeof client.client>['token']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.client>['token']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClientClientIdTokenKindQueryKey>
  >({
    queryKey: getClientClientIdTokenKindQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .client(params)
        .token(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClientClientIdTokenKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.client>[0],
  params2: Parameters<ReturnType<typeof client.client>['token']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientClientIdTokenKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.client>['token']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClientClientIdTokenKindQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClientClientIdTokenKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.client>[0],
  params2: Parameters<ReturnType<typeof client.client>['token']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientClientIdTokenKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.client>['token']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClientClientIdTokenKindQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomainDomainnameQueryKey(params: Parameters<typeof client.domain>[0]) {
  return ['domain', '/domain/{domainname}', params] as const
}

export function getDomainDomainnameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domain>[0],
  options?: Parameters<ReturnType<typeof client.domain>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainDomainnameQueryKey>
  >({
    queryKey: getDomainDomainnameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domain(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainDomainname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domain>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainDomainnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domain>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainDomainnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainDomainname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domain>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainDomainnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domain>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainDomainnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFleetFleetnameQueryKey(params: Parameters<typeof client.fleet>[0]) {
  return ['fleet', '/fleet/{fleetname}', params] as const
}

export function getFleetFleetnameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fleet>[0],
  options?: Parameters<ReturnType<typeof client.fleet>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFleetFleetnameQueryKey>
  >({
    queryKey: getFleetFleetnameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fleet(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFleetFleetname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fleet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFleetFleetnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fleet>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFleetFleetnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFleetFleetname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fleet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFleetFleetnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fleet>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFleetFleetnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamTeamnameQueryKey(params: Parameters<typeof client.team>[0]) {
  return ['team', '/team/{teamname}', params] as const
}

export function getTeamTeamnameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.team>[0],
  options?: Parameters<ReturnType<typeof client.team>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamTeamnameQueryKey>
  >({
    queryKey: getTeamTeamnameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .team(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamTeamname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamTeamnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamTeamname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.team>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamTeamnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamTeamnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTenantTenantnameQueryKey(params: Parameters<typeof client.tenant>[0]) {
  return ['tenant', '/tenant/{tenantname}', params] as const
}

export function getTenantTenantnameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tenant>[0],
  options?: Parameters<ReturnType<typeof client.tenant>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTenantTenantnameQueryKey>
  >({
    queryKey: getTenantTenantnameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tenant(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTenantTenantname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tenant>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantTenantnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tenant>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTenantTenantnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTenantTenantname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tenant>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTenantTenantnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tenant>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTenantTenantnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserMutationKey() {
  return ['user', '/user', 'POST'] as const
}

export function getPostUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.post>[0]
      options?: Parameters<typeof client.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.post>[0]
          options?: Parameters<typeof client.user.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserUsernameQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{username}', params] as const
}

export function getUserUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserUsernameQueryKey>
  >({
    queryKey: getUserUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserUsernameTokenKindQueryKey(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['token']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.user>['token']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{username}/token/{kind}', params, params2, keyArgs] as const
}

export function getUserUsernameTokenKindQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['token']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.user>['token']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUsernameTokenKindQueryKey>
  >({
    queryKey: getUserUsernameTokenKindQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .token(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUsernameTokenKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['token']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUsernameTokenKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['token']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUsernameTokenKindQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUsernameTokenKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['token']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUsernameTokenKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['token']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUsernameTokenKindQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
