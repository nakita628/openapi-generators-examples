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

export function getTagmanagerKey() {
  return ['tagmanager'] as const
}

export function getTagmanagerV2AccountsQueryKey(
  options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/accounts', keyArgs] as const
}

export function getTagmanagerV2AccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2AccountsQueryKey>
  >({
    queryKey: getTagmanagerV2AccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager.v2.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2Accounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagmanagerV2AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2Accounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagmanagerV2AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagmanagerV2AccountsContainersLookupQueryKey(
  options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/accounts/containers:lookup', keyArgs] as const
}

export function getTagmanagerV2AccountsContainersLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2AccountsContainersLookupQueryKey>
  >({
    queryKey: getTagmanagerV2AccountsContainersLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager.v2.accounts['containers:lookup'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2AccountsContainersLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2AccountsContainersLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2AccountsContainersLookupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2AccountsContainersLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2AccountsContainersLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2AccountsContainersLookupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagmanagerV2ParentBuiltInVariablesQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/built_in_variables', params, keyArgs] as const
}

export function getTagmanagerV2ParentBuiltInVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentBuiltInVariablesQueryKey>
  >({
    queryKey: getTagmanagerV2ParentBuiltInVariablesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .built_in_variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentBuiltInVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentBuiltInVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentBuiltInVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentBuiltInVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentBuiltInVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentBuiltInVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentBuiltInVariablesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/built_in_variables', 'POST'] as const
}

export function getPostTagmanagerV2ParentBuiltInVariablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentBuiltInVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .built_in_variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentBuiltInVariables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']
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
  const mutationDefaults = getPostTagmanagerV2ParentBuiltInVariablesMutationOptions<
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

export function getTagmanagerV2ParentClientsQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/clients', params, keyArgs] as const
}

export function getTagmanagerV2ParentClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentClientsQueryKey>
  >({
    queryKey: getTagmanagerV2ParentClientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .clients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentClientsMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/clients', 'POST'] as const
}

export function getPostTagmanagerV2ParentClientsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentClientsMutationOptions<TError, TOnMutateResult>(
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

export function getTagmanagerV2ParentContainersQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/containers', params, keyArgs] as const
}

export function getTagmanagerV2ParentContainersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentContainersQueryKey>
  >({
    queryKey: getTagmanagerV2ParentContainersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .containers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentContainers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentContainersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentContainersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentContainers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentContainersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentContainersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentContainersMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/containers', 'POST'] as const
}

export function getPostTagmanagerV2ParentContainersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentContainersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).containers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentContainers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentContainersMutationOptions<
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

export function getTagmanagerV2ParentDestinationsQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
) {
  return ['tagmanager', '/tagmanager/v2/{parent}/destinations', params] as const
}

export function getTagmanagerV2ParentDestinationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentDestinationsQueryKey>
  >({
    queryKey: getTagmanagerV2ParentDestinationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .destinations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentDestinations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentDestinationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentDestinations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentDestinationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentDestinationsLinkMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/destinations:link', 'POST'] as const
}

export function getPostTagmanagerV2ParentDestinationsLinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentDestinationsLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        ['destinations:link'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentDestinationsLink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']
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
  const mutationDefaults = getPostTagmanagerV2ParentDestinationsLinkMutationOptions<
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

export function getTagmanagerV2ParentEnvironmentsQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/environments', params, keyArgs] as const
}

export function getTagmanagerV2ParentEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentEnvironmentsQueryKey>
  >({
    queryKey: getTagmanagerV2ParentEnvironmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentEnvironmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentEnvironmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentEnvironmentsMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/environments', 'POST'] as const
}

export function getPostTagmanagerV2ParentEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentEnvironmentsMutationOptions<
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

export function getTagmanagerV2ParentFoldersQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/folders', params, keyArgs] as const
}

export function getTagmanagerV2ParentFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentFoldersQueryKey>
  >({
    queryKey: getTagmanagerV2ParentFoldersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentFoldersMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/folders', 'POST'] as const
}

export function getPostTagmanagerV2ParentFoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentFoldersMutationOptions<TError, TOnMutateResult>(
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

export function getTagmanagerV2ParentGtagConfigQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/gtag_config', params, keyArgs] as const
}

export function getTagmanagerV2ParentGtagConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentGtagConfigQueryKey>
  >({
    queryKey: getTagmanagerV2ParentGtagConfigQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .gtag_config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentGtagConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentGtagConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentGtagConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentGtagConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentGtagConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentGtagConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentGtagConfigMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/gtag_config', 'POST'] as const
}

export function getPostTagmanagerV2ParentGtagConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentGtagConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).gtag_config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentGtagConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentGtagConfigMutationOptions<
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

export function getTagmanagerV2ParentTagsQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/tags', params, keyArgs] as const
}

export function getTagmanagerV2ParentTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentTagsQueryKey>
  >({
    queryKey: getTagmanagerV2ParentTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentTagsMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/tags', 'POST'] as const
}

export function getPostTagmanagerV2ParentTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentTagsMutationOptions<TError, TOnMutateResult>(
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

export function getTagmanagerV2ParentTemplatesQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/templates', params, keyArgs] as const
}

export function getTagmanagerV2ParentTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentTemplatesQueryKey>
  >({
    queryKey: getTagmanagerV2ParentTemplatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentTemplatesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/templates', 'POST'] as const
}

export function getPostTagmanagerV2ParentTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentTemplatesMutationOptions<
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

export function getTagmanagerV2ParentTriggersQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/triggers', params, keyArgs] as const
}

export function getTagmanagerV2ParentTriggersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentTriggersQueryKey>
  >({
    queryKey: getTagmanagerV2ParentTriggersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .triggers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentTriggers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentTriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentTriggersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentTriggers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentTriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentTriggersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentTriggersMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/triggers', 'POST'] as const
}

export function getPostTagmanagerV2ParentTriggersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).triggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentTriggersMutationOptions<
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

export function getTagmanagerV2ParentUserPermissionsQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/user_permissions', params, keyArgs] as const
}

export function getTagmanagerV2ParentUserPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentUserPermissionsQueryKey>
  >({
    queryKey: getTagmanagerV2ParentUserPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .user_permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentUserPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentUserPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentUserPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentUserPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentUserPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentUserPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentUserPermissionsMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/user_permissions', 'POST'] as const
}

export function getPostTagmanagerV2ParentUserPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentUserPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .user_permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentUserPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']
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
  const mutationDefaults = getPostTagmanagerV2ParentUserPermissionsMutationOptions<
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

export function getTagmanagerV2ParentVariablesQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/variables', params, keyArgs] as const
}

export function getTagmanagerV2ParentVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentVariablesQueryKey>
  >({
    queryKey: getTagmanagerV2ParentVariablesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentVariablesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/variables', 'POST'] as const
}

export function getPostTagmanagerV2ParentVariablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentVariablesMutationOptions<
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

export function getTagmanagerV2ParentVersionHeadersQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/version_headers', params, keyArgs] as const
}

export function getTagmanagerV2ParentVersionHeadersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentVersionHeadersQueryKey>
  >({
    queryKey: getTagmanagerV2ParentVersionHeadersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .version_headers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentVersionHeaders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentVersionHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentVersionHeadersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentVersionHeaders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentVersionHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentVersionHeadersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagmanagerV2ParentVersionHeadersLatestQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
) {
  return ['tagmanager', '/tagmanager/v2/{parent}/version_headers:latest', params] as const
}

export function getTagmanagerV2ParentVersionHeadersLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentVersionHeadersLatestQueryKey>
  >({
    queryKey: getTagmanagerV2ParentVersionHeadersLatestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        ['version_headers:latest'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentVersionHeadersLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentVersionHeadersLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentVersionHeadersLatestQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentVersionHeadersLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentVersionHeadersLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentVersionHeadersLatestQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagmanagerV2ParentVersionsLiveQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
) {
  return ['tagmanager', '/tagmanager/v2/{parent}/versions:live', params] as const
}

export function getTagmanagerV2ParentVersionsLiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentVersionsLiveQueryKey>
  >({
    queryKey: getTagmanagerV2ParentVersionsLiveQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        ['versions:live'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentVersionsLive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentVersionsLiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentVersionsLiveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentVersionsLive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentVersionsLiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentVersionsLiveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagmanagerV2ParentWorkspacesQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/workspaces', params, keyArgs] as const
}

export function getTagmanagerV2ParentWorkspacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentWorkspacesQueryKey>
  >({
    queryKey: getTagmanagerV2ParentWorkspacesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .workspaces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentWorkspaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentWorkspacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentWorkspaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentWorkspacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentWorkspacesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/workspaces', 'POST'] as const
}

export function getPostTagmanagerV2ParentWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).workspaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentWorkspacesMutationOptions<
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

export function getTagmanagerV2ParentZonesQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/zones', params, keyArgs] as const
}

export function getTagmanagerV2ParentZonesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2ParentZonesQueryKey>
  >({
    queryKey: getTagmanagerV2ParentZonesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .zones.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2ParentZones<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentZonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2ParentZonesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2ParentZones<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2ParentZonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2ParentZonesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentZonesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/zones', 'POST'] as const
}

export function getPostTagmanagerV2ParentZonesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentZonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).zones.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentZones<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentZonesMutationOptions<TError, TOnMutateResult>(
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

export function getTagmanagerV2PathQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{path}', params, keyArgs] as const
}

export function getTagmanagerV2PathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2PathQueryKey>
  >({
    queryKey: getTagmanagerV2PathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2Path<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2PathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagmanagerV2PathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2Path<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2PathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagmanagerV2PathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTagmanagerV2PathMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{path}', 'PUT'] as const
}

export function getPutTagmanagerV2PathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagmanagerV2PathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagmanagerV2Path<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTagmanagerV2PathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTagmanagerV2PathMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{path}', 'DELETE'] as const
}

export function getDeleteTagmanagerV2PathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagmanagerV2PathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagmanagerV2Path<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagmanagerV2PathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2PathBuiltInVariablesRevertMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{path}/built_in_variables:revert', 'POST'] as const
}

export function getPostTagmanagerV2PathBuiltInVariablesRevertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tagmanager.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2PathBuiltInVariablesRevertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        ['built_in_variables:revert'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2PathBuiltInVariablesRevert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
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
  const mutationDefaults = getPostTagmanagerV2PathBuiltInVariablesRevertMutationOptions<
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

export function getTagmanagerV2PathStatusQueryKey(
  params: Parameters<typeof client.tagmanager.v2>[0],
) {
  return ['tagmanager', '/tagmanager/v2/{path}/status', params] as const
}

export function getTagmanagerV2PathStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagmanagerV2PathStatusQueryKey>
  >({
    queryKey: getTagmanagerV2PathStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tagmanager
        .v2(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagmanagerV2PathStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2PathStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagmanagerV2PathStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagmanagerV2PathStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tagmanager.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagmanagerV2PathStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagmanagerV2PathStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
