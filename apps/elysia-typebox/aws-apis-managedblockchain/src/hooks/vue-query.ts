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

export function getAccessorsQueryOptions(options?: Parameters<typeof client.accessors.get>[0]) {
  return {
    queryKey: getAccessorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accessors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccessors<
  TData = Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accessors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
          ReturnType<typeof getAccessorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accessors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccessorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accessors.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accessors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accessors.post>[0]
            options?: Parameters<typeof client.accessors.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/members', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).members.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getNetworksQueryOptions(options?: Parameters<typeof client.networks.get>[0]) {
  return {
    queryKey: getNetworksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
          ReturnType<typeof getNetworksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNetworksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.networks.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.networks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.networks.post>[0]
            options?: Parameters<typeof client.networks.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/nodes', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdNodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdNodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdNodesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdNodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).nodes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['proposals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/proposals', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdProposalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['proposals']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdProposalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .proposals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdProposalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdProposalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .proposals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).proposals.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccessorsAccessorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accessors>[0]>,
) {
  return ['accessors', '/accessors/{AccessorId}', toValue(params)] as const
}

export function getAccessorsAccessorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accessors>[0]>,
  options?: Parameters<ReturnType<typeof client.accessors>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccessorsAccessorIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accessors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccessorsAccessorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accessors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccessorsAccessorIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccessorsAccessorIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accessors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accessors>[0]>) {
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
      const { data, error } = await client.accessors(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accessors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['members']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/members/{memberId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdMembersMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['members']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdMembersMemberIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .members(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdMembersMemberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdMembersMemberIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .members(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['members']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['members']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['members']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .members(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['nodes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/nodes/{nodeId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdNodesNodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['nodes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdNodesNodeIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .nodes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['nodes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdNodesNodeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdNodesNodeIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .nodes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['nodes']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .nodes(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['nodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['nodes']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .nodes(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['nodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']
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

export function getNetworksNetworkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}', toValue(params)] as const
}

export function getNetworksNetworkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNetworksNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdProposalsProposalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['proposals']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/proposals/{proposalId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdProposalsProposalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['proposals']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdProposalsProposalIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .proposals(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['proposals']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdProposalsProposalIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdProposalsProposalIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .proposals(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInvitationsQueryKey(options?: Parameters<typeof client.invitations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invitations', '/invitations', keyArgs] as const
}

export function getInvitationsQueryOptions(options?: Parameters<typeof client.invitations.get>[0]) {
  return {
    queryKey: getInvitationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
          ReturnType<typeof getInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInvitationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.invitations.get({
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

export function getNetworksNetworkIdProposalsProposalIdVotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['proposals']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/proposals/{proposalId}/votes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdProposalsProposalIdVotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['proposals']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdProposalsProposalIdVotesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .proposals(toValue(params2))
        .votes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['proposals']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdProposalsProposalIdVotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdProposalsProposalIdVotesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .proposals(toValue(params2))
          .votes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['proposals']>[0]>,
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
        .networks(toValue(params))
        .proposals(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['proposals']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']
              >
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
        { mutationFn?: unknown }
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.invitations>[0]>) {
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
      const { data, error } = await client.invitations(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.invitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
