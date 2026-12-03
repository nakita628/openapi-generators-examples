import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAccessors<
  TData = Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accessors.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.accessors.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccessorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accessors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccessorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccessors<
  TError = Exclude<Awaited<ReturnType<typeof client.accessors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accessors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accessors.post>[0]
            options?: Parameters<typeof client.accessors.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccessorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createNetworksNetworkIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.networks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNetworksNetworkIdMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNetworksNetworkIdMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostNetworksNetworkIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.networks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetworksNetworkIdMembersMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNetworksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNetworksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.networks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.networks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.networks.post>[0]
            options?: Parameters<typeof client.networks.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetworksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createNetworksNetworkIdNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.networks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNetworksNetworkIdNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNetworksNetworkIdNodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostNetworksNetworkIdNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['nodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.networks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetworksNetworkIdNodesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createNetworksNetworkIdProposals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.networks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNetworksNetworkIdProposalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['proposals']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNetworksNetworkIdProposalsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostNetworksNetworkIdProposals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['proposals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.networks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetworksNetworkIdProposalsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAccessorsAccessorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.accessors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accessors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccessorsAccessorIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accessors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccessorsAccessorIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteAccessorsAccessorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accessors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accessors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccessorsAccessorIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createNetworksNetworkIdMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.networks>[0],
  params2: () => Parameters<ReturnType<typeof client.networks>['members']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNetworksNetworkIdMembersMemberIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['members']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNetworksNetworkIdMembersMemberIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteNetworksNetworkIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.networks>[0],
  params2: () => Parameters<ReturnType<typeof client.networks>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNetworksNetworkIdMembersMemberIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchNetworksNetworkIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.networks>[0],
  params2: () => Parameters<ReturnType<typeof client.networks>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNetworksNetworkIdMembersMemberIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createNetworksNetworkIdNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.networks>[0],
  params2: () => Parameters<ReturnType<typeof client.networks>['nodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNetworksNetworkIdNodesNodeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['nodes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNetworksNetworkIdNodesNodeIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteNetworksNetworkIdNodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.networks>[0],
  params2: () => Parameters<ReturnType<typeof client.networks>['nodes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNetworksNetworkIdNodesNodeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchNetworksNetworkIdNodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['nodes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.networks>[0],
  params2: () => Parameters<ReturnType<typeof client.networks>['nodes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNetworksNetworkIdNodesNodeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createNetworksNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.networks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNetworksNetworkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNetworksNetworkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createNetworksNetworkIdProposalsProposalId<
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
  params: () => Parameters<typeof client.networks>[0],
  params2: () => Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNetworksNetworkIdProposalsProposalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['proposals']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNetworksNetworkIdProposalsProposalIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInvitationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInvitationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNetworksNetworkIdProposalsProposalIdVotes<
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
  params: () => Parameters<typeof client.networks>[0],
  params2: () => Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getNetworksNetworkIdProposalsProposalIdVotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNetworksNetworkIdProposalsProposalIdVotesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostNetworksNetworkIdProposalsProposalIdVotes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['proposals']>['votes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.networks>[0],
  params2: () => Parameters<ReturnType<typeof client.networks>['proposals']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetworksNetworkIdProposalsProposalIdVotesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteInvitationsInvitationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.invitations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInvitationsInvitationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
