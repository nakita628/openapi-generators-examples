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

export function getAccessorsKey() {
  return ['accessors'] as const
}

export function getInvitationsKey() {
  return ['invitations'] as const
}

export function getNetworksKey() {
  return ['networks'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getAccessorsQueryKey(options?: Parameters<typeof client.accessors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accessors', '/accessors', keyArgs] as const
}

export function getAccessorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accessors.get>>['error'], null>,
>(options?: Parameters<typeof client.accessors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccessorsQueryKey>
  >({
    queryKey: getAccessorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accessors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccessors<
  TData = Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accessors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccessorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accessors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccessorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccessors<
  TData = Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accessors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccessorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accessors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccessorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccessorsMutationKey() {
  return ['accessors', '/accessors', 'POST'] as const
}

export function getPostAccessorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accessors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accessors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accessors.post>[0]
      options?: Parameters<typeof client.accessors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accessors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccessors<
  TError = Exclude<Awaited<ReturnType<typeof client.accessors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accessors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accessors.post>[0]
          options?: Parameters<typeof client.accessors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccessorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdMembersQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/members', params, keyArgs] as const
}

export function getNetworksNetworkIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdMembersQueryKey>
  >({
    queryKey: getNetworksNetworkIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdMembersMutationKey() {
  return ['networks', '/networks/{networkId}/members', 'POST'] as const
}

export function getPostNetworksNetworkIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdMembersMutationOptions<TError, TOnMutateResult>(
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

export function getNetworksQueryKey(options?: Parameters<typeof client.networks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks', keyArgs] as const
}

export function getNetworksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(options?: Parameters<typeof client.networks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksQueryKey>
  >({
    queryKey: getNetworksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNetworksMutationKey() {
  return ['networks', '/networks', 'POST'] as const
}

export function getPostNetworksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.networks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.networks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.networks.post>[0]
      options?: Parameters<typeof client.networks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.networks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.networks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.networks.post>[0]
          options?: Parameters<typeof client.networks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdNodesQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/nodes', params, keyArgs] as const
}

export function getNetworksNetworkIdNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdNodesQueryKey>
  >({
    queryKey: getNetworksNetworkIdNodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdNodesMutationKey() {
  return ['networks', '/networks/{networkId}/nodes', 'POST'] as const
}

export function getPostNetworksNetworkIdNodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['nodes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['nodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).nodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['nodes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['nodes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdNodesMutationOptions<TError, TOnMutateResult>(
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

export function getNetworksNetworkIdProposalsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['proposals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/proposals', params, keyArgs] as const
}

export function getNetworksNetworkIdProposalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['proposals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdProposalsQueryKey>
  >({
    queryKey: getNetworksNetworkIdProposalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .proposals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdProposals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['proposals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdProposalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdProposals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['proposals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdProposalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdProposalsMutationKey() {
  return ['networks', '/networks/{networkId}/proposals', 'POST'] as const
}

export function getPostNetworksNetworkIdProposalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['proposals']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['proposals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdProposalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).proposals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdProposals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['proposals']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['proposals']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdProposalsMutationOptions<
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

export function getAccessorsAccessorIdQueryKey(params: Parameters<typeof client.accessors>[0]) {
  return ['accessors', '/accessors/{AccessorId}', params] as const
}

export function getAccessorsAccessorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accessors>[0],
  options?: Parameters<ReturnType<typeof client.accessors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccessorsAccessorIdQueryKey>
  >({
    queryKey: getAccessorsAccessorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accessors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccessorsAccessorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accessors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessorsAccessorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accessors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccessorsAccessorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccessorsAccessorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accessors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccessorsAccessorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accessors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccessorsAccessorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccessorsAccessorIdMutationKey() {
  return ['accessors', '/accessors/{AccessorId}', 'DELETE'] as const
}

export function getDeleteAccessorsAccessorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accessors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accessors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accessors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accessors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accessors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccessorsAccessorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accessors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccessorsAccessorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accessors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accessors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accessors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accessors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accessors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccessorsAccessorIdMutationOptions<TError, TOnMutateResult>(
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

export function getNetworksNetworkIdMembersMemberIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['members']>[0],
) {
  return ['networks', '/networks/{networkId}/members/{memberId}', params, params2] as const
}

export function getNetworksNetworkIdMembersMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdMembersMemberIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdMembersMemberIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdMembersMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdMembersMemberIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdMembersMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdMembersMemberIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteNetworksNetworkIdMembersMemberIdMutationKey() {
  return ['networks', '/networks/{networkId}/members/{memberId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['members']>['delete']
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
  const mutationDefaults = getDeleteNetworksNetworkIdMembersMemberIdMutationOptions<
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

export function getPatchNetworksNetworkIdMembersMemberIdMutationKey() {
  return ['networks', '/networks/{networkId}/members/{memberId}', 'PATCH'] as const
}

export function getPatchNetworksNetworkIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNetworksNetworkIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).members(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNetworksNetworkIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['members']>['patch']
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
  const mutationDefaults = getPatchNetworksNetworkIdMembersMemberIdMutationOptions<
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

export function getNetworksNetworkIdNodesNodeIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['nodes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/nodes/{nodeId}', params, params2, keyArgs] as const
}

export function getNetworksNetworkIdNodesNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['nodes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdNodesNodeIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdNodesNodeIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .nodes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['nodes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdNodesNodeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['nodes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdNodesNodeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteNetworksNetworkIdNodesNodeIdMutationKey() {
  return ['networks', '/networks/{networkId}/nodes/{nodeId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdNodesNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['nodes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).nodes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdNodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['nodes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNetworksNetworkIdNodesNodeIdMutationOptions<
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

export function getPatchNetworksNetworkIdNodesNodeIdMutationKey() {
  return ['networks', '/networks/{networkId}/nodes/{nodeId}', 'PATCH'] as const
}

export function getPatchNetworksNetworkIdNodesNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['nodes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNetworksNetworkIdNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).nodes(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNetworksNetworkIdNodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['nodes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNetworksNetworkIdNodesNodeIdMutationOptions<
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

export function getNetworksNetworkIdQueryKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{networkId}', params] as const
}

export function getNetworksNetworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworksNetworkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworksNetworkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworksNetworkIdProposalsProposalIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
) {
  return ['networks', '/networks/{networkId}/proposals/{proposalId}', params, params2] as const
}

export function getNetworksNetworkIdProposalsProposalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdProposalsProposalIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdProposalsProposalIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .proposals(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdProposalsProposalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdProposalsProposalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdProposalsProposalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdProposalsProposalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdProposalsProposalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdProposalsProposalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInvitationsQueryKey(options?: Parameters<typeof client.invitations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invitations', '/invitations', keyArgs] as const
}

export function getInvitationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.invitations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitationsQueryKey>
  >({
    queryKey: getInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworksNetworkIdProposalsProposalIdVotesQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/proposals/{proposalId}/votes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdProposalsProposalIdVotesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdProposalsProposalIdVotesQueryKey>
  >({
    queryKey: getNetworksNetworkIdProposalsProposalIdVotesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .proposals(params2)
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdProposalsProposalIdVotes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdProposalsProposalIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdProposalsProposalIdVotesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdProposalsProposalIdVotes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdProposalsProposalIdVotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdProposalsProposalIdVotesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdProposalsProposalIdVotesMutationKey() {
  return ['networks', '/networks/{networkId}/proposals/{proposalId}/votes', 'POST'] as const
}

export function getPostNetworksNetworkIdProposalsProposalIdVotesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdProposalsProposalIdVotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .proposals(params2)
        .votes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdProposalsProposalIdVotes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdProposalsProposalIdVotesMutationOptions<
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

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInvitationsInvitationIdMutationKey() {
  return ['invitations', '/invitations/{invitationId}', 'DELETE'] as const
}

export function getDeleteInvitationsInvitationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invitations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.invitations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInvitationsInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInvitationsInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invitations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.invitations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInvitationsInvitationIdMutationOptions<TError, TOnMutateResult>(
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
