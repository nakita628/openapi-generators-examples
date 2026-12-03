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

export function getAuthKey() {
  return ['auth'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getDevicesKey() {
  return ['devices'] as const
}

export function getFacilitiesKey() {
  return ['facilities'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getImplementationKey() {
  return ['implementation'] as const
}

export function getIpsKey() {
  return ['ips'] as const
}

export function getMacsKey() {
  return ['macs'] as const
}

export function getMemberJoiningRulesKey() {
  return ['member-joining-rules'] as const
}

export function getMetroAreaNetworksKey() {
  return ['metro-area-networks'] as const
}

export function getMetroAreasKey() {
  return ['metro-areas'] as const
}

export function getNetworkFeatureConfigsKey() {
  return ['network-feature-configs'] as const
}

export function getNetworkFeaturesKey() {
  return ['network-features'] as const
}

export function getNetworkServiceConfigsKey() {
  return ['network-service-configs'] as const
}

export function getNetworkServicesKey() {
  return ['network-services'] as const
}

export function getPopsKey() {
  return ['pops'] as const
}

export function getPortsKey() {
  return ['ports'] as const
}

export function getProductOfferingsKey() {
  return ['product-offerings'] as const
}

export function getRoleAssignmentsKey() {
  return ['role-assignments'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getAccountsQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountsMutationKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function getPostAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.post>[0]
          options?: Parameters<typeof client.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsIdQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{id}', params] as const
}

export function getAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsIdQueryKey>
  >({
    queryKey: getAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountsIdMutationKey() {
  return ['accounts', '/accounts/{id}', 'PUT'] as const
}

export function getPutAccountsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountsIdMutationKey() {
  return ['accounts', '/accounts/{id}', 'DELETE'] as const
}

export function getDeleteAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountsIdMutationKey() {
  return ['accounts', '/accounts/{id}', 'PATCH'] as const
}

export function getPatchAccountsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthRefreshMutationKey() {
  return ['auth', '/auth/refresh', 'POST'] as const
}

export function getPostAuthRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.refresh.post>[0]
      options?: Parameters<typeof client.auth.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.refresh.post>[0]
          options?: Parameters<typeof client.auth.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'POST'] as const
}

export function getPostAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.token.post>[0]
      options?: Parameters<typeof client.auth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.token.post>[0]
          options?: Parameters<typeof client.auth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionsQueryKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function getConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >({
    queryKey: getConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConnectionsIdQueryKey(params: Parameters<typeof client.connections>[0]) {
  return ['connections', '/connections/{id}', params] as const
}

export function getConnectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsIdQueryKey>
  >({
    queryKey: getConnectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsQueryKey(options?: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContactsMutationKey() {
  return ['contacts', '/contacts', 'POST'] as const
}

export function getPostContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.post>[0]
      options?: Parameters<typeof client.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.post>[0]
          options?: Parameters<typeof client.contacts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsIdQueryKey(params: Parameters<typeof client.contacts>[0]) {
  return ['contacts', '/contacts/{id}', params] as const
}

export function getContactsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdQueryKey>
  >({
    queryKey: getContactsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutContactsIdMutationKey() {
  return ['contacts', '/contacts/{id}', 'PUT'] as const
}

export function getPutContactsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteContactsIdMutationKey() {
  return ['contacts', '/contacts/{id}', 'DELETE'] as const
}

export function getDeleteContactsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchContactsIdMutationKey() {
  return ['contacts', '/contacts/{id}', 'PATCH'] as const
}

export function getPatchContactsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchContactsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.contacts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.contacts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchContactsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDevicesQueryKey(options?: Parameters<typeof client.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices', keyArgs] as const
}

export function getDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesQueryKey>
  >({
    queryKey: getDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDevices<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevices<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevicesIdQueryKey(params: Parameters<typeof client.devices>[0]) {
  return ['devices', '/devices/{id}', params] as const
}

export function getDevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdQueryKey>
  >({
    queryKey: getDevicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFacilitiesQueryKey(options?: Parameters<typeof client.facilities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['facilities', '/facilities', keyArgs] as const
}

export function getFacilitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.get>>['error'], null>,
>(options?: Parameters<typeof client.facilities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFacilitiesQueryKey>
  >({
    queryKey: getFacilitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.facilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFacilities<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFacilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.facilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFacilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFacilities<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFacilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.facilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFacilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFacilitiesIdQueryKey(params: Parameters<typeof client.facilities>[0]) {
  return ['facilities', '/facilities/{id}', params] as const
}

export function getFacilitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.facilities>[0],
  options?: Parameters<ReturnType<typeof client.facilities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFacilitiesIdQueryKey>
  >({
    queryKey: getFacilitiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .facilities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFacilitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.facilities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFacilitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.facilities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFacilitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFacilitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.facilities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFacilitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.facilities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFacilitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getImplementationQueryKey() {
  return ['implementation', '/implementation'] as const
}

export function getImplementationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.implementation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.implementation.get>>['error'], null>,
>(options?: Parameters<typeof client.implementation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.implementation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImplementationQueryKey>
  >({
    queryKey: getImplementationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.implementation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useImplementation<
  TData = Extract<Awaited<ReturnType<typeof client.implementation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.implementation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.implementation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImplementationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.implementation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getImplementationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseImplementation<
  TData = Extract<Awaited<ReturnType<typeof client.implementation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.implementation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.implementation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getImplementationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.implementation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getImplementationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpsQueryKey(options?: Parameters<typeof client.ips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ips', '/ips', keyArgs] as const
}

export function getIpsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(options?: Parameters<typeof client.ips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsQueryKey>
  >({
    queryKey: getIpsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIps<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIps<
  TData = Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpsMutationKey() {
  return ['ips', '/ips', 'POST'] as const
}

export function getPostIpsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ips.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ips.post>[0]
      options?: Parameters<typeof client.ips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIps<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ips.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ips.post>[0]
          options?: Parameters<typeof client.ips.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpsIdQueryKey(params: Parameters<typeof client.ips>[0]) {
  return ['ips', '/ips/{id}', params] as const
}

export function getIpsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: Parameters<ReturnType<typeof client.ips>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsIdQueryKey>
  >({
    queryKey: getIpsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ips(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIpsIdMutationKey() {
  return ['ips', '/ips/{id}', 'PUT'] as const
}

export function getPutIpsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ips>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ips>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ips>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ips>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIpsIdMutationKey() {
  return ['ips', '/ips/{id}', 'PATCH'] as const
}

export function getPatchIpsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ips>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ips>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ips>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ips>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMacsQueryKey(options?: Parameters<typeof client.macs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['macs', '/macs', keyArgs] as const
}

export function getMacsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.macs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macs.get>>['error'], null>,
>(options?: Parameters<typeof client.macs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.macs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMacsQueryKey>
  >({
    queryKey: getMacsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.macs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMacs<
  TData = Extract<Awaited<ReturnType<typeof client.macs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.macs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMacsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMacs<
  TData = Extract<Awaited<ReturnType<typeof client.macs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.macs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMacsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMacsMutationKey() {
  return ['macs', '/macs', 'POST'] as const
}

export function getPostMacsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.macs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.macs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.macs.post>[0]
      options?: Parameters<typeof client.macs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMacsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.macs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMacs<
  TError = Exclude<Awaited<ReturnType<typeof client.macs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.macs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.macs.post>[0]
          options?: Parameters<typeof client.macs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMacsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMacsIdQueryKey(params: Parameters<typeof client.macs>[0]) {
  return ['macs', '/macs/{id}', params] as const
}

export function getMacsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.macs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.macs>[0],
  options?: Parameters<ReturnType<typeof client.macs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.macs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMacsIdQueryKey>
  >({
    queryKey: getMacsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .macs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMacsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.macs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.macs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.macs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMacsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.macs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMacsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMacsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.macs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.macs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.macs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMacsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.macs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMacsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMacsIdMutationKey() {
  return ['macs', '/macs/{id}', 'DELETE'] as const
}

export function getDeleteMacsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.macs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.macs>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.macs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.macs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMacsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.macs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMacsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.macs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.macs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.macs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.macs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMacsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMemberJoiningRulesQueryKey(
  options?: Parameters<(typeof client)['member-joining-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member-joining-rules', '/member-joining-rules', keyArgs] as const
}

export function getMemberJoiningRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['member-joining-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['member-joining-rules']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['member-joining-rules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['member-joining-rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMemberJoiningRulesQueryKey>
  >({
    queryKey: getMemberJoiningRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['member-joining-rules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMemberJoiningRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['member-joining-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['member-joining-rules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['member-joining-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberJoiningRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['member-joining-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMemberJoiningRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMemberJoiningRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['member-joining-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['member-joining-rules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['member-joining-rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberJoiningRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['member-joining-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMemberJoiningRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMemberJoiningRulesMutationKey() {
  return ['member-joining-rules', '/member-joining-rules', 'POST'] as const
}

export function getPostMemberJoiningRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['member-joining-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['member-joining-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['member-joining-rules']['post']>[0]
      options?: Parameters<(typeof client)['member-joining-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMemberJoiningRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['member-joining-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMemberJoiningRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['member-joining-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['member-joining-rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['member-joining-rules']['post']>[0]
          options?: Parameters<(typeof client)['member-joining-rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMemberJoiningRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMemberJoiningRulesIdQueryKey(
  params: Parameters<(typeof client)['member-joining-rules']>[0],
) {
  return ['member-joining-rules', '/member-joining-rules/{id}', params] as const
}

export function getMemberJoiningRulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['member-joining-rules']>[0],
  options?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMemberJoiningRulesIdQueryKey>
  >({
    queryKey: getMemberJoiningRulesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['member-joining-rules'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMemberJoiningRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['member-joining-rules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberJoiningRulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMemberJoiningRulesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMemberJoiningRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['member-joining-rules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberJoiningRulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMemberJoiningRulesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMemberJoiningRulesIdMutationKey() {
  return ['member-joining-rules', '/member-joining-rules/{id}', 'PUT'] as const
}

export function getPutMemberJoiningRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['member-joining-rules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['member-joining-rules']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMemberJoiningRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['member-joining-rules'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMemberJoiningRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['member-joining-rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['member-joining-rules']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMemberJoiningRulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteMemberJoiningRulesIdMutationKey() {
  return ['member-joining-rules', '/member-joining-rules/{id}', 'DELETE'] as const
}

export function getDeleteMemberJoiningRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['member-joining-rules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMemberJoiningRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['member-joining-rules'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMemberJoiningRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['member-joining-rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMemberJoiningRulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMemberJoiningRulesIdMutationKey() {
  return ['member-joining-rules', '/member-joining-rules/{id}', 'PATCH'] as const
}

export function getPatchMemberJoiningRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['member-joining-rules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['member-joining-rules']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMemberJoiningRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['member-joining-rules'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMemberJoiningRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['member-joining-rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['member-joining-rules']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['member-joining-rules']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['member-joining-rules']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMemberJoiningRulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getMetroAreaNetworksQueryKey(
  options?: Parameters<(typeof client)['metro-area-networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metro-area-networks', '/metro-area-networks', keyArgs] as const
}

export function getMetroAreaNetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metro-area-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['metro-area-networks']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['metro-area-networks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['metro-area-networks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetroAreaNetworksQueryKey>
  >({
    queryKey: getMetroAreaNetworksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['metro-area-networks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetroAreaNetworks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metro-area-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['metro-area-networks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['metro-area-networks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetroAreaNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['metro-area-networks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetroAreaNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetroAreaNetworks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metro-area-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['metro-area-networks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['metro-area-networks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetroAreaNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['metro-area-networks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetroAreaNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetroAreaNetworksIdQueryKey(
  params: Parameters<(typeof client)['metro-area-networks']>[0],
) {
  return ['metro-area-networks', '/metro-area-networks/{id}', params] as const
}

export function getMetroAreaNetworksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-area-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-area-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metro-area-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['metro-area-networks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['metro-area-networks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetroAreaNetworksIdQueryKey>
  >({
    queryKey: getMetroAreaNetworksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['metro-area-networks'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetroAreaNetworksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-area-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-area-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metro-area-networks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metro-area-networks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetroAreaNetworksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metro-area-networks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetroAreaNetworksIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetroAreaNetworksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-area-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-area-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metro-area-networks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metro-area-networks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetroAreaNetworksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metro-area-networks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetroAreaNetworksIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMetroAreasQueryKey(
  options?: Parameters<(typeof client)['metro-areas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metro-areas', '/metro-areas', keyArgs] as const
}

export function getMetroAreasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metro-areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['metro-areas']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['metro-areas']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['metro-areas']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetroAreasQueryKey>
  >({
    queryKey: getMetroAreasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['metro-areas'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetroAreas<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metro-areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['metro-areas']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['metro-areas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetroAreasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['metro-areas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetroAreasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetroAreas<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['metro-areas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['metro-areas']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['metro-areas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetroAreasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['metro-areas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetroAreasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetroAreasIdQueryKey(params: Parameters<(typeof client)['metro-areas']>[0]) {
  return ['metro-areas', '/metro-areas/{id}', params] as const
}

export function getMetroAreasIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-areas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-areas']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metro-areas']>[0],
  options?: Parameters<ReturnType<(typeof client)['metro-areas']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['metro-areas']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetroAreasIdQueryKey>
  >({
    queryKey: getMetroAreasIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['metro-areas'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetroAreasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-areas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-areas']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metro-areas']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metro-areas']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetroAreasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metro-areas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetroAreasIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetroAreasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-areas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metro-areas']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metro-areas']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metro-areas']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetroAreasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metro-areas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetroAreasIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworkFeatureConfigsQueryKey(
  options?: Parameters<(typeof client)['network-feature-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network-feature-configs', '/network-feature-configs', keyArgs] as const
}

export function getNetworkFeatureConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-feature-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-feature-configs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['network-feature-configs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-feature-configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkFeatureConfigsQueryKey>
  >({
    queryKey: getNetworkFeatureConfigsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-feature-configs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkFeatureConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-feature-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-feature-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-feature-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkFeatureConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-feature-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkFeatureConfigsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkFeatureConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-feature-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-feature-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-feature-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkFeatureConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-feature-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkFeatureConfigsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNetworkFeatureConfigsMutationKey() {
  return ['network-feature-configs', '/network-feature-configs', 'POST'] as const
}

export function getPostNetworkFeatureConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-feature-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-feature-configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['network-feature-configs']['post']>[0]
      options?: Parameters<(typeof client)['network-feature-configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworkFeatureConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-feature-configs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworkFeatureConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-feature-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-feature-configs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['network-feature-configs']['post']>[0]
          options?: Parameters<(typeof client)['network-feature-configs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworkFeatureConfigsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNetworkFeatureConfigsIdQueryKey(
  params: Parameters<(typeof client)['network-feature-configs']>[0],
) {
  return ['network-feature-configs', '/network-feature-configs/{id}', params] as const
}

export function getNetworkFeatureConfigsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-feature-configs']>[0],
  options?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkFeatureConfigsIdQueryKey>
  >({
    queryKey: getNetworkFeatureConfigsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-feature-configs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkFeatureConfigsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-feature-configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkFeatureConfigsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworkFeatureConfigsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworkFeatureConfigsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-feature-configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkFeatureConfigsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworkFeatureConfigsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworkFeatureConfigsIdMutationKey() {
  return ['network-feature-configs', '/network-feature-configs/{id}', 'PUT'] as const
}

export function getPutNetworkFeatureConfigsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-feature-configs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-feature-configs']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworkFeatureConfigsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-feature-configs'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworkFeatureConfigsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-feature-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['network-feature-configs']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworkFeatureConfigsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteNetworkFeatureConfigsIdMutationKey() {
  return ['network-feature-configs', '/network-feature-configs/{id}', 'DELETE'] as const
}

export function getDeleteNetworkFeatureConfigsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-feature-configs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworkFeatureConfigsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-feature-configs'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworkFeatureConfigsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-feature-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNetworkFeatureConfigsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchNetworkFeatureConfigsIdMutationKey() {
  return ['network-feature-configs', '/network-feature-configs/{id}', 'PATCH'] as const
}

export function getPatchNetworkFeatureConfigsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-feature-configs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-feature-configs']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNetworkFeatureConfigsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-feature-configs'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNetworkFeatureConfigsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-feature-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-feature-configs']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['network-feature-configs']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['network-feature-configs']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNetworkFeatureConfigsIdMutationOptions<TError, TOnMutateResult>(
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

export function getNetworkFeaturesQueryKey(
  options?: Parameters<(typeof client)['network-features']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network-features', '/network-features', keyArgs] as const
}

export function getNetworkFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-features']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['network-features']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-features']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkFeaturesQueryKey>
  >({
    queryKey: getNetworkFeaturesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-features'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkFeatures<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-features']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkFeaturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkFeatures<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-features']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkFeaturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworkFeaturesIdQueryKey(
  params: Parameters<(typeof client)['network-features']>[0],
) {
  return ['network-features', '/network-features/{id}', params] as const
}

export function getNetworkFeaturesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-features']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-features']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-features']>[0],
  options?: Parameters<ReturnType<(typeof client)['network-features']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-features']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkFeaturesIdQueryKey>
  >({
    queryKey: getNetworkFeaturesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-features'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkFeaturesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-features']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-features']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-features']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-features']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkFeaturesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-features']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkFeaturesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkFeaturesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-features']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-features']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-features']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-features']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkFeaturesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-features']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkFeaturesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworkServiceConfigsQueryKey(
  options?: Parameters<(typeof client)['network-service-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network-service-configs', '/network-service-configs', keyArgs] as const
}

export function getNetworkServiceConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-service-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-service-configs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['network-service-configs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-service-configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkServiceConfigsQueryKey>
  >({
    queryKey: getNetworkServiceConfigsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-service-configs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkServiceConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-service-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-service-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-service-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServiceConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-service-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkServiceConfigsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkServiceConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-service-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-service-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-service-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServiceConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-service-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkServiceConfigsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNetworkServiceConfigsMutationKey() {
  return ['network-service-configs', '/network-service-configs', 'POST'] as const
}

export function getPostNetworkServiceConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-service-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-service-configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['network-service-configs']['post']>[0]
      options?: Parameters<(typeof client)['network-service-configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworkServiceConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-service-configs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworkServiceConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-service-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-service-configs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['network-service-configs']['post']>[0]
          options?: Parameters<(typeof client)['network-service-configs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworkServiceConfigsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNetworkServiceConfigsIdQueryKey(
  params: Parameters<(typeof client)['network-service-configs']>[0],
) {
  return ['network-service-configs', '/network-service-configs/{id}', params] as const
}

export function getNetworkServiceConfigsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: Parameters<ReturnType<(typeof client)['network-service-configs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkServiceConfigsIdQueryKey>
  >({
    queryKey: getNetworkServiceConfigsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-service-configs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkServiceConfigsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServiceConfigsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-service-configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworkServiceConfigsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworkServiceConfigsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServiceConfigsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-service-configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworkServiceConfigsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworkServiceConfigsIdMutationKey() {
  return ['network-service-configs', '/network-service-configs/{id}', 'PUT'] as const
}

export function getPutNetworkServiceConfigsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-service-configs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-service-configs']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['network-service-configs']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworkServiceConfigsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-service-configs'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworkServiceConfigsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['network-service-configs']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['network-service-configs']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworkServiceConfigsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteNetworkServiceConfigsIdMutationKey() {
  return ['network-service-configs', '/network-service-configs/{id}', 'DELETE'] as const
}

export function getDeleteNetworkServiceConfigsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-service-configs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-service-configs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['network-service-configs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworkServiceConfigsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-service-configs'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworkServiceConfigsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['network-service-configs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['network-service-configs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNetworkServiceConfigsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchNetworkServiceConfigsIdMutationKey() {
  return ['network-service-configs', '/network-service-configs/{id}', 'PATCH'] as const
}

export function getPatchNetworkServiceConfigsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-service-configs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-service-configs']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['network-service-configs']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNetworkServiceConfigsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-service-configs'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNetworkServiceConfigsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-service-configs']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['network-service-configs']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['network-service-configs']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNetworkServiceConfigsIdMutationOptions<TError, TOnMutateResult>(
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

export function getNetworkServiceConfigsIdCancellationPolicyQueryKey(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'network-service-configs',
    '/network-service-configs/{id}/cancellation-policy',
    params,
    keyArgs,
  ] as const
}

export function getNetworkServiceConfigsIdCancellationPolicyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkServiceConfigsIdCancellationPolicyQueryKey>
  >({
    queryKey: getNetworkServiceConfigsIdCancellationPolicyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-service-configs'](params)[
        'cancellation-policy'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkServiceConfigsIdCancellationPolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServiceConfigsIdCancellationPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworkServiceConfigsIdCancellationPolicyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworkServiceConfigsIdCancellationPolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-service-configs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServiceConfigsIdCancellationPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['network-service-configs']>['cancellation-policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworkServiceConfigsIdCancellationPolicyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworkServicesQueryKey(
  options?: Parameters<(typeof client)['network-services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network-services', '/network-services', keyArgs] as const
}

export function getNetworkServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-services']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['network-services']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-services']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkServicesQueryKey>
  >({
    queryKey: getNetworkServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-services'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkServices<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-services']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkServices<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-services']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNetworkServicesMutationKey() {
  return ['network-services', '/network-services', 'POST'] as const
}

export function getPostNetworkServicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-services']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-services']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['network-services']['post']>[0]
      options?: Parameters<(typeof client)['network-services']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworkServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-services'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworkServices<
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-services']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-services']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['network-services']['post']>[0]
          options?: Parameters<(typeof client)['network-services']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworkServicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNetworkServicesIdQueryKey(
  params: Parameters<(typeof client)['network-services']>[0],
) {
  return ['network-services', '/network-services/{id}', params] as const
}

export function getNetworkServicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: Parameters<ReturnType<(typeof client)['network-services']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkServicesIdQueryKey>
  >({
    queryKey: getNetworkServicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-services'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-services']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkServicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworkServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-services']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkServicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutNetworkServicesIdMutationKey() {
  return ['network-services', '/network-services/{id}', 'PUT'] as const
}

export function getPutNetworkServicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-services']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-services']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['network-services']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworkServicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-services'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworkServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['network-services']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['network-services']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworkServicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteNetworkServicesIdMutationKey() {
  return ['network-services', '/network-services/{id}', 'DELETE'] as const
}

export function getDeleteNetworkServicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-services']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-services']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['network-services']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworkServicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-services'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworkServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['network-services']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['network-services']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNetworkServicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchNetworkServicesIdMutationKey() {
  return ['network-services', '/network-services/{id}', 'PATCH'] as const
}

export function getPatchNetworkServicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-services']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-services']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['network-services']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNetworkServicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-services'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNetworkServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['network-services']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['network-services']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNetworkServicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNetworkServicesIdCancellationPolicyQueryKey(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'network-services',
    '/network-services/{id}/cancellation-policy',
    params,
    keyArgs,
  ] as const
}

export function getNetworkServicesIdCancellationPolicyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkServicesIdCancellationPolicyQueryKey>
  >({
    queryKey: getNetworkServicesIdCancellationPolicyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-services'](params)['cancellation-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkServicesIdCancellationPolicy<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServicesIdCancellationPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworkServicesIdCancellationPolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworkServicesIdCancellationPolicy<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServicesIdCancellationPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['network-services']>['cancellation-policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworkServicesIdCancellationPolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworkServicesIdChangeRequestQueryKey(
  params: Parameters<(typeof client)['network-services']>[0],
) {
  return ['network-services', '/network-services/{id}/change-request', params] as const
}

export function getNetworkServicesIdChangeRequestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: Parameters<ReturnType<(typeof client)['network-services']>['change-request']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkServicesIdChangeRequestQueryKey>
  >({
    queryKey: getNetworkServicesIdChangeRequestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-services'](params)['change-request'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkServicesIdChangeRequest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServicesIdChangeRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['network-services']>['change-request']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworkServicesIdChangeRequestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworkServicesIdChangeRequest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkServicesIdChangeRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['network-services']>['change-request']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworkServicesIdChangeRequestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworkServicesIdChangeRequestMutationKey() {
  return ['network-services', '/network-services/{id}/change-request', 'POST'] as const
}

export function getPostNetworkServicesIdChangeRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-services']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-services']>['change-request']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['network-services']>['change-request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworkServicesIdChangeRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-services'](params)['change-request'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworkServicesIdChangeRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['network-services']>['change-request']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['network-services']>['change-request']['post']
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
  const mutationDefaults = getPostNetworkServicesIdChangeRequestMutationOptions<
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

export function getDeleteNetworkServicesIdChangeRequestMutationKey() {
  return ['network-services', '/network-services/{id}/change-request', 'DELETE'] as const
}

export function getDeleteNetworkServicesIdChangeRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-services']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['network-services']>['change-request']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['network-services']>['change-request']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworkServicesIdChangeRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-services'](params)['change-request'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworkServicesIdChangeRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['network-services']>['change-request']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['network-services']>['change-request']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['network-services']>['change-request']['delete']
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
  const mutationDefaults = getDeleteNetworkServicesIdChangeRequestMutationOptions<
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

export function getPopsQueryKey(options?: Parameters<typeof client.pops.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pops', '/pops', keyArgs] as const
}

export function getPopsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pops.get>>['error'], null>,
>(options?: Parameters<typeof client.pops.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pops.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPopsQueryKey>
  >({
    queryKey: getPopsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pops.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePops<
  TData = Extract<Awaited<ReturnType<typeof client.pops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pops.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pops.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPopsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPopsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePops<
  TData = Extract<Awaited<ReturnType<typeof client.pops.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pops.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pops.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPopsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPopsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPopsIdQueryKey(params: Parameters<typeof client.pops>[0]) {
  return ['pops', '/pops/{id}', params] as const
}

export function getPopsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pops>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pops>[0],
  options?: Parameters<ReturnType<typeof client.pops>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pops>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPopsIdQueryKey>
  >({
    queryKey: getPopsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pops(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePopsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pops>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pops>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pops>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPopsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPopsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePopsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pops>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pops>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pops>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pops>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPopsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pops>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPopsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPortsQueryKey(options?: Parameters<typeof client.ports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ports', '/ports', keyArgs] as const
}

export function getPortsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ports.get>>['error'], null>,
>(options?: Parameters<typeof client.ports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortsQueryKey>
  >({
    queryKey: getPortsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePorts<
  TData = Extract<Awaited<ReturnType<typeof client.ports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPortsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePorts<
  TData = Extract<Awaited<ReturnType<typeof client.ports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPortsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPortsIdQueryKey(params: Parameters<typeof client.ports>[0]) {
  return ['ports', '/ports/{id}', params] as const
}

export function getPortsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ports>[0],
  options?: Parameters<ReturnType<typeof client.ports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortsIdQueryKey>
  >({
    queryKey: getPortsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPortsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePortsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPortsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProductOfferingsQueryKey(
  options?: Parameters<(typeof client)['product-offerings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product-offerings', '/product-offerings', keyArgs] as const
}

export function getProductOfferingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product-offerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['product-offerings']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['product-offerings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product-offerings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductOfferingsQueryKey>
  >({
    queryKey: getProductOfferingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product-offerings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProductOfferings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product-offerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['product-offerings']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product-offerings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product-offerings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductOfferingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductOfferings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product-offerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['product-offerings']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product-offerings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product-offerings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductOfferingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProductOfferingsIdQueryKey(
  params: Parameters<(typeof client)['product-offerings']>[0],
) {
  return ['product-offerings', '/product-offerings/{id}', params] as const
}

export function getProductOfferingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['product-offerings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['product-offerings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['product-offerings']>[0],
  options?: Parameters<ReturnType<(typeof client)['product-offerings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['product-offerings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductOfferingsIdQueryKey>
  >({
    queryKey: getProductOfferingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product-offerings'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProductOfferingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['product-offerings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['product-offerings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['product-offerings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['product-offerings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductOfferingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['product-offerings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductOfferingsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductOfferingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['product-offerings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['product-offerings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['product-offerings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['product-offerings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductOfferingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['product-offerings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductOfferingsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRoleAssignmentsQueryKey(
  options?: Parameters<(typeof client)['role-assignments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['role-assignments', '/role-assignments', keyArgs] as const
}

export function getRoleAssignmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['role-assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-assignments']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['role-assignments']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['role-assignments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoleAssignmentsQueryKey>
  >({
    queryKey: getRoleAssignmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['role-assignments'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoleAssignments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['role-assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-assignments']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['role-assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['role-assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRoleAssignmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoleAssignments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['role-assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-assignments']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['role-assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['role-assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRoleAssignmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRoleAssignmentsMutationKey() {
  return ['role-assignments', '/role-assignments', 'POST'] as const
}

export function getPostRoleAssignmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-assignments']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['role-assignments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['role-assignments']['post']>[0]
      options?: Parameters<(typeof client)['role-assignments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoleAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['role-assignments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoleAssignments<
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-assignments']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['role-assignments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['role-assignments']['post']>[0]
          options?: Parameters<(typeof client)['role-assignments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoleAssignmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoleAssignmentsAssignmentIdQueryKey(
  params: Parameters<(typeof client)['role-assignments']>[0],
) {
  return ['role-assignments', '/role-assignments/{assignment_id}', params] as const
}

export function getRoleAssignmentsAssignmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-assignments']>[0],
  options?: Parameters<ReturnType<(typeof client)['role-assignments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoleAssignmentsAssignmentIdQueryKey>
  >({
    queryKey: getRoleAssignmentsAssignmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['role-assignments'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoleAssignmentsAssignmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-assignments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleAssignmentsAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['role-assignments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRoleAssignmentsAssignmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRoleAssignmentsAssignmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-assignments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleAssignmentsAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['role-assignments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRoleAssignmentsAssignmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteRoleAssignmentsAssignmentIdMutationKey() {
  return ['role-assignments', '/role-assignments/{assignment_id}', 'DELETE'] as const
}

export function getDeleteRoleAssignmentsAssignmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['role-assignments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['role-assignments']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['role-assignments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRoleAssignmentsAssignmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['role-assignments'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRoleAssignmentsAssignmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['role-assignments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['role-assignments']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['role-assignments']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['role-assignments']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRoleAssignmentsAssignmentIdMutationOptions<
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

export function getRolesQueryKey(options?: Parameters<typeof client.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles', keyArgs] as const
}

export function getRolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesQueryKey>
  >({
    queryKey: getRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRolesIdQueryKey(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles/{id}', params, keyArgs] as const
}

export function getRolesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesIdQueryKey>
  >({
    queryKey: getRolesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRolesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRolesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
