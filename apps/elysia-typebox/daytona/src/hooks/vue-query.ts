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

export function getAdminKey() {
  return ['admin'] as const
}

export function getApiKeysKey() {
  return ['api-keys'] as const
}

export function getAuditKey() {
  return ['audit'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getDockerRegistryKey() {
  return ['docker-registry'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getObjectStorageKey() {
  return ['object-storage'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPreviewKey() {
  return ['preview'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getRunnersKey() {
  return ['runners'] as const
}

export function getSandboxKey() {
  return ['sandbox'] as const
}

export function getSharedRegionsKey() {
  return ['shared-regions'] as const
}

export function getSnapshotsKey() {
  return ['snapshots'] as const
}

export function getToolboxKey() {
  return ['toolbox'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVolumesKey() {
  return ['volumes'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.get({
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

export function getApiKeysQueryKey() {
  return ['api-keys', '/api-keys'] as const
}

export function getApiKeysQueryOptions(
  options?: Parameters<(typeof client)['api-keys']['get']>[0],
) {
  return {
    queryKey: getApiKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          ReturnType<typeof getApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-keys'].get({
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

export function getPostApiKeysMutationKey() {
  return ['api-keys', '/api-keys', 'POST'] as const
}

export function getPostApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['api-keys']['post']>[0]
      options?: Parameters<(typeof client)['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['api-keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['api-keys']['post']>[0]
            options?: Parameters<(typeof client)['api-keys']['post']>[1]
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
  const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiKeysCurrentQueryKey() {
  return ['api-keys', '/api-keys/current'] as const
}

export function getApiKeysCurrentQueryOptions(
  options?: Parameters<(typeof client)['api-keys']['current']['get']>[0],
) {
  return {
    queryKey: getApiKeysCurrentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-keys'].current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiKeysCurrent<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiKeysCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['current']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiKeysCurrentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-keys'].current.get({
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

export function getApiKeysNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
) {
  return ['api-keys', '/api-keys/{name}', toValue(params)] as const
}

export function getApiKeysNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiKeysNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-keys'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiKeysName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiKeysNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiKeysNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-keys'](toValue(params)).get({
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

export function getDeleteApiKeysNameMutationKey() {
  return ['api-keys', '/api-keys/{name}', 'DELETE'] as const
}

export function getDeleteApiKeysNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeysName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiKeysNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiKeysUserIdNameMutationKey() {
  return ['api-keys', '/api-keys/{userId}/{name}', 'DELETE'] as const
}

export function getDeleteApiKeysUserIdNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['api-keys']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysUserIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](toValue(params))(toValue(params2)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeysUserIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['api-keys']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<(typeof client)['api-keys']>>['delete']>[1]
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
  const mutationDefaults = getDeleteApiKeysUserIdNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getOrganizationsInvitationsQueryKey() {
  return ['organizations', '/organizations/invitations'] as const
}

export function getOrganizationsInvitationsQueryOptions(
  options?: Parameters<typeof client.organizations.invitations.get>[0],
) {
  return {
    queryKey: getOrganizationsInvitationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organizations.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.organizations.invitations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.organizations.invitations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationsInvitationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organizations.invitations.get({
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

export function getOrganizationsInvitationsCountQueryKey() {
  return ['organizations', '/organizations/invitations/count'] as const
}

export function getOrganizationsInvitationsCountQueryOptions(
  options?: Parameters<typeof client.organizations.invitations.count.get>[0],
) {
  return {
    queryKey: getOrganizationsInvitationsCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organizations.invitations.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsInvitationsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.invitations.count.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsInvitationsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.invitations.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationsInvitationsCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organizations.invitations.count.get({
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

export function getPostOrganizationsInvitationsInvitationIdAcceptMutationKey() {
  return ['organizations', '/organizations/invitations/{invitationId}/accept', 'POST'] as const
}

export function getPostOrganizationsInvitationsInvitationIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations.invitations>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations.invitations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations.invitations>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations.invitations>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsInvitationsInvitationIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations
        .invitations(toValue(params))
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsInvitationsInvitationIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations.invitations>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations.invitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations.invitations>['accept']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.organizations.invitations>['accept']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations.invitations>['accept']['post']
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
  const mutationDefaults = getPostOrganizationsInvitationsInvitationIdAcceptMutationOptions<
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

export function getPostOrganizationsInvitationsInvitationIdDeclineMutationKey() {
  return ['organizations', '/organizations/invitations/{invitationId}/decline', 'POST'] as const
}

export function getPostOrganizationsInvitationsInvitationIdDeclineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations.invitations>['decline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations.invitations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['decline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations.invitations>['decline']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations.invitations>['decline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsInvitationsInvitationIdDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations
        .invitations(toValue(params))
        .decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsInvitationsInvitationIdDecline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations.invitations>['decline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations.invitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations.invitations>['decline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.organizations.invitations>['decline']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations.invitations>['decline']['post']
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
  const mutationDefaults = getPostOrganizationsInvitationsInvitationIdDeclineMutationOptions<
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

export function getOrganizationsQueryKey() {
  return ['organizations', '/organizations'] as const
}

export function getOrganizationsQueryOptions(
  options?: Parameters<typeof client.organizations.get>[0],
) {
  return {
    queryKey: getOrganizationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
          ReturnType<typeof getOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organizations.get({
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

export function getPostOrganizationsMutationKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function getPostOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organizations.post>[0]
      options?: Parameters<typeof client.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.organizations.post>[0]
            options?: Parameters<typeof client.organizations.post>[1]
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
  const mutationDefaults = getPostOrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrganizationsOrganizationIdDefaultRegionMutationKey() {
  return ['organizations', '/organizations/{organizationId}/default-region', 'PATCH'] as const
}

export function getPatchOrganizationsOrganizationIdDefaultRegionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['default-region']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['default-region']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['default-region']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['default-region']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdDefaultRegionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        ['default-region'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationsOrganizationIdDefaultRegion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['default-region']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['default-region']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['default-region']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['default-region']['patch']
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
  const mutationDefaults = getPatchOrganizationsOrganizationIdDefaultRegionMutationOptions<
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

export function getOrganizationsOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}', toValue(params)] as const
}

export function getOrganizationsOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOrganizationsOrganizationIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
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
  const mutationDefaults = getDeleteOrganizationsOrganizationIdMutationOptions<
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

export function getOrganizationsOrganizationIdUsageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/usage', toValue(params)] as const
}

export function getOrganizationsOrganizationIdUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['usage']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdUsageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrganizationIdUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdUsageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .usage.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchOrganizationsOrganizationIdQuotaMutationKey() {
  return ['organizations', '/organizations/{organizationId}/quota', 'PATCH'] as const
}

export function getPatchOrganizationsOrganizationIdQuotaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['quota']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['quota']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(toValue(params)).quota.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationsOrganizationIdQuota<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['quota']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['quota']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['quota']['patch']>[1]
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
  const mutationDefaults = getPatchOrganizationsOrganizationIdQuotaMutationOptions<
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

export function getPatchOrganizationsOrganizationIdQuotaRegionIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}/quota/{regionId}', 'PATCH'] as const
}

export function getPatchOrganizationsOrganizationIdQuotaRegionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['quota']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdQuotaRegionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .quota(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationsOrganizationIdQuotaRegionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['quota']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']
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
  const mutationDefaults = getPatchOrganizationsOrganizationIdQuotaRegionIdMutationOptions<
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

export function getPostOrganizationsOrganizationIdLeaveMutationKey() {
  return ['organizations', '/organizations/{organizationId}/leave', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(toValue(params)).leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['leave']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['leave']['post']>[1]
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
  const mutationDefaults = getPostOrganizationsOrganizationIdLeaveMutationOptions<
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

export function getPostOrganizationsOrganizationIdSuspendMutationKey() {
  return ['organizations', '/organizations/{organizationId}/suspend', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['suspend']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['suspend']['post']>[1]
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
  const mutationDefaults = getPostOrganizationsOrganizationIdSuspendMutationOptions<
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

export function getPostOrganizationsOrganizationIdUnsuspendMutationKey() {
  return ['organizations', '/organizations/{organizationId}/unsuspend', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdUnsuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['unsuspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['unsuspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdUnsuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .unsuspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdUnsuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['unsuspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['unsuspend']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['unsuspend']['post']>[1]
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
  const mutationDefaults = getPostOrganizationsOrganizationIdUnsuspendMutationOptions<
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

export function getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0]
  >,
) {
  return [
    'organizations',
    '/organizations/otel-config/by-sandbox-auth-token/{authToken}',
    toValue(params),
  ] as const
}

export function getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organizations['otel-config']
        ['by-sandbox-auth-token'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOtelConfigBySandboxAuthTokenAuthToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.organizations)['otel-config']['by-sandbox-auth-token']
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
                  (typeof client.organizations)['otel-config']['by-sandbox-auth-token']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organizations['otel-config']
          ['by-sandbox-auth-token'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdOtelConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/otel-config', toValue(params)] as const
}

export function getOrganizationsOrganizationIdOtelConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdOtelConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        ['otel-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrganizationIdOtelConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdOtelConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdOtelConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          ['otel-config'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganizationsOrganizationIdOtelConfigMutationKey() {
  return ['organizations', '/organizations/{organizationId}/otel-config', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdOtelConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdOtelConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        ['otel-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdOtelConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['put']>[1]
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
  const mutationDefaults = getPutOrganizationsOrganizationIdOtelConfigMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdOtelConfigMutationKey() {
  return ['organizations', '/organizations/{organizationId}/otel-config', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdOtelConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['otel-config']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdOtelConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        ['otel-config'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdOtelConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organizations>['otel-config']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['otel-config']['delete']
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
  const mutationDefaults = getDeleteOrganizationsOrganizationIdOtelConfigMutationOptions<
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

export function getPostOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/sandbox-default-limited-network-egress',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        ['sandbox-default-limited-network-egress'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['sandbox-default-limited-network-egress']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.organizations
                >['sandbox-default-limited-network-egress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.organizations
              >['sandbox-default-limited-network-egress']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.organizations
              >['sandbox-default-limited-network-egress']['post']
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
    getPostOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressMutationOptions<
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

export function getPutOrganizationsOrganizationIdExperimentalConfigMutationKey() {
  return ['organizations', '/organizations/{organizationId}/experimental-config', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdExperimentalConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['experimental-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['experimental-config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['experimental-config']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['experimental-config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdExperimentalConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        ['experimental-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdExperimentalConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['experimental-config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['experimental-config']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['experimental-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['experimental-config']['put']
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
  const mutationDefaults = getPutOrganizationsOrganizationIdExperimentalConfigMutationOptions<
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

export function getOrganizationsOrganizationIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/roles', toValue(params)] as const
}

export function getOrganizationsOrganizationIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdRolesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrganizationIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdRolesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdRolesMutationKey() {
  return ['organizations', '/organizations/{organizationId}/roles', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(toValue(params)).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['roles']['post']>[1]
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
  const mutationDefaults = getPostOrganizationsOrganizationIdRolesMutationOptions<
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

export function getPutOrganizationsOrganizationIdRolesRoleIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}/roles/{roleId}', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['roles']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .roles(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['roles']>['put']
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
  const mutationDefaults = getPutOrganizationsOrganizationIdRolesRoleIdMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdRolesRoleIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}/roles/{roleId}', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['roles']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .roles(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdRolesRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['roles']>['delete']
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
  const mutationDefaults = getDeleteOrganizationsOrganizationIdRolesRoleIdMutationOptions<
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

export function getOrganizationsOrganizationIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/users', toValue(params)] as const
}

export function getOrganizationsOrganizationIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdUsersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrganizationIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdUsersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdUsersUserIdAccessMutationKey() {
  return ['organizations', '/organizations/{organizationId}/users/{userId}/access', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdUsersUserIdAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdUsersUserIdAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .users(toValue(params2))
        .access.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdUsersUserIdAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['users']>['access']['post']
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
  const mutationDefaults = getPostOrganizationsOrganizationIdUsersUserIdAccessMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdUsersUserIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}/users/{userId}', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['users']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['users']>['delete']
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
  const mutationDefaults = getDeleteOrganizationsOrganizationIdUsersUserIdMutationOptions<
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

export function getOrganizationsOrganizationIdInvitationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/invitations', toValue(params)] as const
}

export function getOrganizationsOrganizationIdInvitationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdInvitationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrganizationIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdInvitationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .invitations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdInvitationsMutationKey() {
  return ['organizations', '/organizations/{organizationId}/invitations', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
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
  const mutationDefaults = getPostOrganizationsOrganizationIdInvitationsMutationOptions<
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

export function getPutOrganizationsOrganizationIdInvitationsInvitationIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/invitations/{invitationId}',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdInvitationsInvitationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['invitations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdInvitationsInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .invitations(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['invitations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['put']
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
  const mutationDefaults = getPutOrganizationsOrganizationIdInvitationsInvitationIdMutationOptions<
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

export function getPostOrganizationsOrganizationIdInvitationsInvitationIdCancelMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/invitations/{invitationId}/cancel',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdInvitationsInvitationIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['invitations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdInvitationsInvitationIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .invitations(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdInvitationsInvitationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['invitations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['invitations']>['cancel']['post']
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
    getPostOrganizationsOrganizationIdInvitationsInvitationIdCancelMutationOptions<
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

export function getRegionsQueryKey() {
  return ['regions', '/regions'] as const
}

export function getRegionsQueryOptions(options?: Parameters<typeof client.regions.get>[0]) {
  return {
    queryKey: getRegionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          ReturnType<typeof getRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.regions.get({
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

export function getPostRegionsMutationKey() {
  return ['regions', '/regions', 'POST'] as const
}

export function getPostRegionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.regions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.regions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.regions.post>[0]
      options?: Parameters<typeof client.regions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.regions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.regions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.regions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.regions.post>[0]
            options?: Parameters<typeof client.regions.post>[1]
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
  const mutationDefaults = getPostRegionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
) {
  return ['regions', '/regions/{id}', toValue(params)] as const
}

export function getRegionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
  options?: Parameters<ReturnType<typeof client.regions>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .regions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .regions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRegionsIdMutationKey() {
  return ['regions', '/regions/{id}', 'DELETE'] as const
}

export function getDeleteRegionsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.regions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.regions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.regions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRegionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.regions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRegionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.regions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.regions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.regions>['delete']>[1]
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
  const mutationDefaults = getDeleteRegionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRegionsIdMutationKey() {
  return ['regions', '/regions/{id}', 'PATCH'] as const
}

export function getPatchRegionsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.regions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.regions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.regions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRegionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.regions(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRegionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.regions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.regions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.regions>['patch']>[1]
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
  const mutationDefaults = getPatchRegionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRegionsIdRegenerateProxyApiKeyMutationKey() {
  return ['regions', '/regions/{id}/regenerate-proxy-api-key', 'POST'] as const
}

export function getPostRegionsIdRegenerateProxyApiKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>[0]
      options?: Parameters<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegionsIdRegenerateProxyApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .regions(toValue(params))
        ['regenerate-proxy-api-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegionsIdRegenerateProxyApiKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.regions>['regenerate-proxy-api-key']['post']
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
  const mutationDefaults = getPostRegionsIdRegenerateProxyApiKeyMutationOptions<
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

export function getPostRegionsIdRegenerateSshGatewayApiKeyMutationKey() {
  return ['regions', '/regions/{id}/regenerate-ssh-gateway-api-key', 'POST'] as const
}

export function getPostRegionsIdRegenerateSshGatewayApiKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegionsIdRegenerateSshGatewayApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .regions(toValue(params))
        ['regenerate-ssh-gateway-api-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegionsIdRegenerateSshGatewayApiKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.regions>['regenerate-ssh-gateway-api-key']['post']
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
  const mutationDefaults = getPostRegionsIdRegenerateSshGatewayApiKeyMutationOptions<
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

export function getPostRegionsIdRegenerateSnapshotManagerCredentialsMutationKey() {
  return ['regions', '/regions/{id}/regenerate-snapshot-manager-credentials', 'POST'] as const
}

export function getPostRegionsIdRegenerateSnapshotManagerCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegionsIdRegenerateSnapshotManagerCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .regions(toValue(params))
        ['regenerate-snapshot-manager-credentials'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegionsIdRegenerateSnapshotManagerCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.regions>['regenerate-snapshot-manager-credentials']['post']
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
  const mutationDefaults = getPostRegionsIdRegenerateSnapshotManagerCredentialsMutationOptions<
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

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions(options?: Parameters<typeof client.users.me.get>[0]) {
  return {
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.get({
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

export function getUsersAccountProvidersQueryKey() {
  return ['users', '/users/account-providers'] as const
}

export function getUsersAccountProvidersQueryOptions(
  options?: Parameters<(typeof client.users)['account-providers']['get']>[0],
) {
  return {
    queryKey: getUsersAccountProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users['account-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersAccountProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersAccountProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users)['account-providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersAccountProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users['account-providers'].get({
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

export function getPostUsersLinkedAccountsMutationKey() {
  return ['users', '/users/linked-accounts', 'POST'] as const
}

export function getPostUsersLinkedAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['linked-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users)['linked-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.users)['linked-accounts']['post']>[0]
      options?: Parameters<(typeof client.users)['linked-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersLinkedAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users['linked-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersLinkedAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['linked-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.users)['linked-accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.users)['linked-accounts']['post']>[0]
            options?: Parameters<(typeof client.users)['linked-accounts']['post']>[1]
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
  const mutationDefaults = getPostUsersLinkedAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersLinkedAccountsProviderProviderUserIdMutationKey() {
  return ['users', '/users/linked-accounts/{provider}/{providerUserId}', 'DELETE'] as const
}

export function getDeleteUsersLinkedAccountsProviderProviderUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.users)['linked-accounts']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.users)['linked-accounts']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersLinkedAccountsProviderProviderUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users['linked-accounts'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersLinkedAccountsProviderProviderUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.users)['linked-accounts']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.users)['linked-accounts']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.users)['linked-accounts']>>['delete']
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
  const mutationDefaults = getDeleteUsersLinkedAccountsProviderProviderUserIdMutationOptions<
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

export function getPostUsersMfaSmsEnrollMutationKey() {
  return ['users', '/users/mfa/sms/enroll', 'POST'] as const
}

export function getPostUsersMfaSmsEnrollMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.mfa.sms.enroll.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.mfa.sms.enroll.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.mfa.sms.enroll.post>[0]
      options?: Parameters<typeof client.users.mfa.sms.enroll.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMfaSmsEnrollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.mfa.sms.enroll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMfaSmsEnroll<
  TError = Exclude<Awaited<ReturnType<typeof client.users.mfa.sms.enroll.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.mfa.sms.enroll.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.users.mfa.sms.enroll.post>[0]
            options?: Parameters<typeof client.users.mfa.sms.enroll.post>[1]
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
  const mutationDefaults = getPostUsersMfaSmsEnrollMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSharedRegionsQueryKey() {
  return ['shared-regions', '/shared-regions'] as const
}

export function getSharedRegionsQueryOptions(
  options?: Parameters<(typeof client)['shared-regions']['get']>[0],
) {
  return {
    queryKey: getSharedRegionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shared-regions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSharedRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-regions']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shared-regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['shared-regions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shared-regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedRegionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shared-regions'].get({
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

export function getSandboxQueryKey(options?: Parameters<typeof client.sandbox.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox', keyArgs] as const
}

export function getSandboxQueryOptions(options?: Parameters<typeof client.sandbox.get>[0]) {
  return {
    queryKey: getSandboxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sandbox.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSandbox<
  TData = Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
          ReturnType<typeof getSandboxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sandbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSandboxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sandbox.get({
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

export function getPostSandboxMutationKey() {
  return ['sandbox', '/sandbox', 'POST'] as const
}

export function getPostSandboxMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sandbox.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sandbox.post>[0]
      options?: Parameters<typeof client.sandbox.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandbox<
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sandbox.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sandbox.post>[0]
            options?: Parameters<typeof client.sandbox.post>[1]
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
  const mutationDefaults = getPostSandboxMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSandboxPaginatedQueryKey(
  options?: Parameters<typeof client.sandbox.paginated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/paginated', keyArgs] as const
}

export function getSandboxPaginatedQueryOptions(
  options?: Parameters<typeof client.sandbox.paginated.get>[0],
) {
  return {
    queryKey: getSandboxPaginatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sandbox.paginated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxPaginated<
  TData = Extract<
    Awaited<ReturnType<typeof client.sandbox.paginated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.paginated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandbox.paginated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sandbox.paginated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxPaginatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sandbox.paginated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSandboxPaginatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sandbox.paginated.get({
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

export function getSandboxForRunnerQueryKey(
  options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/for-runner', keyArgs] as const
}

export function getSandboxForRunnerQueryOptions(
  options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0],
) {
  return {
    queryKey: getSandboxForRunnerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sandbox['for-runner'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxForRunner<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxForRunnerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSandboxForRunnerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sandbox['for-runner'].get({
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

export function getSandboxSandboxIdOrNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxIdOrName}', toValue(params), keyArgs] as const
}

export function getSandboxSandboxIdOrNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdOrNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdOrNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdOrNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSandboxSandboxIdOrNameMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}', 'DELETE'] as const
}

export function getDeleteSandboxSandboxIdOrNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSandboxSandboxIdOrNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSandboxSandboxIdOrName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['delete']>[1]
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
  const mutationDefaults = getDeleteSandboxSandboxIdOrNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostSandboxSandboxIdOrNameRecoverMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/recover', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameRecoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['recover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['recover']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).recover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['recover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['recover']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['recover']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameRecoverMutationOptions<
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

export function getPostSandboxSandboxIdOrNameStartMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/start', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['start']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['start']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameStartMutationOptions<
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

export function getPostSandboxSandboxIdOrNameStopMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/stop', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['stop']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameStopMutationOptions<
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

export function getPostSandboxSandboxIdOrNamePauseMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/pause', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNamePauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNamePauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNamePause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['pause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['pause']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNamePauseMutationOptions<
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

export function getPostSandboxSandboxIdOrNameResizeMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/resize', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameResizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['resize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['resize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).resize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameResize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['resize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['resize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['resize']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameResizeMutationOptions<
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

export function getPutSandboxSandboxIdOrNameLabelsMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/labels', 'PUT'] as const
}

export function getPutSandboxSandboxIdOrNameLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['labels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['labels']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSandboxSandboxIdOrNameLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).labels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSandboxSandboxIdOrNameLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['labels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['labels']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['labels']['put']>[1]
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
  const mutationDefaults = getPutSandboxSandboxIdOrNameLabelsMutationOptions<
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

export function getPutSandboxSandboxIdStateMutationKey() {
  return ['sandbox', '/sandbox/{sandboxId}/state', 'PUT'] as const
}

export function getPutSandboxSandboxIdStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['state']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSandboxSandboxIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSandboxSandboxIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['state']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['state']['put']>[1]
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
  const mutationDefaults = getPutSandboxSandboxIdStateMutationOptions<TError, TOnMutateResult>(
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

export function getPostSandboxSandboxIdOrNameBackupMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/backup', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameBackupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['backup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['backup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).backup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameBackup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['backup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['backup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['backup']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameBackupMutationOptions<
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

export function getPostSandboxSandboxIdOrNameSnapshotMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/snapshot', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['snapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['snapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameSnapshot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['snapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['snapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['snapshot']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameSnapshotMutationOptions<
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

export function getPostSandboxSandboxIdOrNameForkMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/fork', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameForkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['fork']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameForkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).fork.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['fork']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['fork']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameForkMutationOptions<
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

export function getSandboxSandboxIdOrNameForksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['forks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxIdOrName}/forks', toValue(params), keyArgs] as const
}

export function getSandboxSandboxIdOrNameForksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['forks']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdOrNameForksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .forks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdOrNameForks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdOrNameForksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['forks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdOrNameForksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .forks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxSandboxIdOrNameParentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
) {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/parent', toValue(params)] as const
}

export function getSandboxSandboxIdOrNameParentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['parent']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdOrNameParentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .parent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdOrNameParent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdOrNameParentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['parent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdOrNameParentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .parent.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxSandboxIdOrNameAncestorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
) {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/ancestors', toValue(params)] as const
}

export function getSandboxSandboxIdOrNameAncestorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['ancestors']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdOrNameAncestorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .ancestors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdOrNameAncestors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdOrNameAncestorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['ancestors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdOrNameAncestorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .ancestors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSandboxSandboxIdOrNamePublicIsPublicMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/public/{isPublic}', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNamePublicIsPublicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['public']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNamePublicIsPublicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .public(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNamePublicIsPublic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['public']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['public']>['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNamePublicIsPublicMutationOptions<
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

export function getPostSandboxSandboxIdLastActivityMutationKey() {
  return ['sandbox', '/sandbox/{sandboxId}/last-activity', 'POST'] as const
}

export function getPostSandboxSandboxIdLastActivityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['last-activity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['last-activity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdLastActivityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        ['last-activity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdLastActivity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['last-activity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['last-activity']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['last-activity']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdLastActivityMutationOptions<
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

export function getPostSandboxSandboxIdOrNameAutostopIntervalMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/autostop/{interval}', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameAutostopIntervalMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['autostop']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameAutostopIntervalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .autostop(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameAutostopInterval<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['autostop']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sandbox>['autostop']>['post']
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameAutostopIntervalMutationOptions<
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

export function getPostSandboxSandboxIdOrNameAutoarchiveIntervalMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/autoarchive/{interval}', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameAutoarchiveIntervalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['autoarchive']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameAutoarchiveIntervalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .autoarchive(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameAutoarchiveInterval<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['autoarchive']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameAutoarchiveIntervalMutationOptions<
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

export function getPostSandboxSandboxIdOrNameAutodeleteIntervalMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/autodelete/{interval}', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameAutodeleteIntervalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['autodelete']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameAutodeleteIntervalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .autodelete(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameAutodeleteInterval<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['autodelete']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameAutodeleteIntervalMutationOptions<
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

export function getPostSandboxSandboxIdOrNameNetworkSettingsMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/network-settings', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameNetworkSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['network-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['network-settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameNetworkSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        ['network-settings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameNetworkSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['network-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['network-settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['network-settings']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameNetworkSettingsMutationOptions<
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

export function getPostSandboxSandboxIdOrNameArchiveMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/archive', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandbox(toValue(params)).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['archive']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameArchiveMutationOptions<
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

export function getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['ports']>[0]>,
) {
  return [
    'sandbox',
    '/sandbox/{sandboxIdOrName}/ports/{port}/preview-url',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['ports']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .ports(toValue(params2))
        ['preview-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdOrNamePortsPortPreviewUrl<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .ports(toValue(params2))
          ['preview-url'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['ports']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sandbox',
    '/sandbox/{sandboxIdOrName}/ports/{port}/signed-preview-url',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['ports']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .ports(toValue(params2))
        ['signed-preview-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdOrNamePortsPortSignedPreviewUrl<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['ports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .ports(toValue(params2))
          ['signed-preview-url'].get({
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

export function getPostSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireMutationKey() {
  return [
    'sandbox',
    '/sandbox/{sandboxIdOrName}/ports/{port}/signed-preview-url/{token}/expire',
    'POST',
  ] as const
}

export function getPostSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
        >['expire']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['ports']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
          >['expire']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
        >['expire']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
        >['expire']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .ports(toValue(params2))
        ['signed-preview-url'](toValue(params3))
        .expire.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
        >['expire']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sandbox>['ports']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
                >['expire']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
              >['expire']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
              >['expire']['post']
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
    getPostSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireMutationOptions<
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

export function getSandboxSandboxIdOrNameBuildLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['build-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxIdOrName}/build-logs', toValue(params), keyArgs] as const
}

export function getSandboxSandboxIdOrNameBuildLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['build-logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdOrNameBuildLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        ['build-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdOrNameBuildLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdOrNameBuildLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['build-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdOrNameBuildLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          ['build-logs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxSandboxIdOrNameBuildLogsUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
) {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/build-logs-url', toValue(params)] as const
}

export function getSandboxSandboxIdOrNameBuildLogsUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['build-logs-url']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdOrNameBuildLogsUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        ['build-logs-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdOrNameBuildLogsUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdOrNameBuildLogsUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['build-logs-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdOrNameBuildLogsUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          ['build-logs-url'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSandboxSandboxIdOrNameSshAccessMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/ssh-access', 'POST'] as const
}

export function getPostSandboxSandboxIdOrNameSshAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxSandboxIdOrNameSshAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        ['ssh-access'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxSandboxIdOrNameSshAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['post']>[1]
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
  const mutationDefaults = getPostSandboxSandboxIdOrNameSshAccessMutationOptions<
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

export function getDeleteSandboxSandboxIdOrNameSshAccessMutationKey() {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/ssh-access', 'DELETE'] as const
}

export function getDeleteSandboxSandboxIdOrNameSshAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSandboxSandboxIdOrNameSshAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        ['ssh-access'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSandboxSandboxIdOrNameSshAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['ssh-access']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sandbox>['ssh-access']['delete']>[1]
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
  const mutationDefaults = getDeleteSandboxSandboxIdOrNameSshAccessMutationOptions<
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

export function getSandboxSshAccessValidateQueryKey(
  options: Parameters<(typeof client.sandbox)['ssh-access']['validate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/ssh-access/validate', keyArgs] as const
}

export function getSandboxSshAccessValidateQueryOptions(
  options: Parameters<(typeof client.sandbox)['ssh-access']['validate']['get']>[0],
) {
  return {
    queryKey: getSandboxSshAccessValidateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sandbox['ssh-access'].validate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSshAccessValidate<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSshAccessValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sandbox)['ssh-access']['validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSandboxSshAccessValidateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sandbox['ssh-access'].validate.get({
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

export function getSandboxSandboxIdToolboxProxyUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
) {
  return ['sandbox', '/sandbox/{sandboxId}/toolbox-proxy-url', toValue(params)] as const
}

export function getSandboxSandboxIdToolboxProxyUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdToolboxProxyUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        ['toolbox-proxy-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdToolboxProxyUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdToolboxProxyUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdToolboxProxyUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          ['toolbox-proxy-url'].get({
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

export function getSandboxSandboxIdOrganizationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
) {
  return ['sandbox', '/sandbox/{sandboxId}/organization', toValue(params)] as const
}

export function getSandboxSandboxIdOrganizationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['organization']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdOrganizationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .organization.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdOrganizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdOrganizationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .organization.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxSandboxIdRegionQuotaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
) {
  return ['sandbox', '/sandbox/{sandboxId}/region-quota', toValue(params)] as const
}

export function getSandboxSandboxIdRegionQuotaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: Parameters<ReturnType<typeof client.sandbox>['region-quota']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdRegionQuotaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        ['region-quota'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdRegionQuota<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdRegionQuotaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['region-quota']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdRegionQuotaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          ['region-quota'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRunnersQueryKey(options?: Parameters<typeof client.runners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['runners', '/runners', keyArgs] as const
}

export function getRunnersQueryOptions(options?: Parameters<typeof client.runners.get>[0]) {
  return {
    queryKey: getRunnersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.runners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRunners<
  TData = Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
          ReturnType<typeof getRunnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRunnersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.runners.get({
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

export function getPostRunnersMutationKey() {
  return ['runners', '/runners', 'POST'] as const
}

export function getPostRunnersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.runners.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.runners.post>[0]
      options?: Parameters<typeof client.runners.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRunnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.runners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRunners<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.runners.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.runners.post>[0]
            options?: Parameters<typeof client.runners.post>[1]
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
  const mutationDefaults = getPostRunnersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRunnersMeQueryKey() {
  return ['runners', '/runners/me'] as const
}

export function getRunnersMeQueryOptions(options?: Parameters<typeof client.runners.me.get>[0]) {
  return {
    queryKey: getRunnersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.runners.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRunnersMe<
  TData = Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runners.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
          ReturnType<typeof getRunnersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runners.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRunnersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.runners.me.get({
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

export function getRunnersBySandboxSandboxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.runners)['by-sandbox']>[0]>,
) {
  return ['runners', '/runners/by-sandbox/{sandboxId}', toValue(params)] as const
}

export function getRunnersBySandboxSandboxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.runners)['by-sandbox']>[0]>,
  options?: Parameters<ReturnType<(typeof client.runners)['by-sandbox']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRunnersBySandboxSandboxIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.runners['by-sandbox'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRunnersBySandboxSandboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.runners)['by-sandbox']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRunnersBySandboxSandboxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.runners)['by-sandbox']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRunnersBySandboxSandboxIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.runners['by-sandbox'](toValue(params)).get({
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

export function getRunnersBySnapshotRefQueryKey(
  options: Parameters<(typeof client.runners)['by-snapshot-ref']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['runners', '/runners/by-snapshot-ref', keyArgs] as const
}

export function getRunnersBySnapshotRefQueryOptions(
  options: Parameters<(typeof client.runners)['by-snapshot-ref']['get']>[0],
) {
  return {
    queryKey: getRunnersBySnapshotRefQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.runners['by-snapshot-ref'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRunnersBySnapshotRef<
  TData = Extract<
    Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRunnersBySnapshotRefQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.runners)['by-snapshot-ref']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRunnersBySnapshotRefQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.runners['by-snapshot-ref'].get({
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

export function getRunnersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>,
) {
  return ['runners', '/runners/{id}', toValue(params)] as const
}

export function getRunnersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>,
  options?: Parameters<ReturnType<typeof client.runners>['get']>[0],
) {
  return {
    queryKey: computed(() => getRunnersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .runners(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRunnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRunnersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRunnersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .runners(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRunnersIdMutationKey() {
  return ['runners', '/runners/{id}', 'DELETE'] as const
}

export function getDeleteRunnersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.runners>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.runners>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.runners>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRunnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.runners(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRunnersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runners>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.runners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.runners>['delete']>[1]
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
  const mutationDefaults = getDeleteRunnersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRunnersIdFullQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>,
) {
  return ['runners', '/runners/{id}/full', toValue(params)] as const
}

export function getRunnersIdFullQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>,
  options?: Parameters<ReturnType<typeof client.runners>['full']['get']>[0],
) {
  return {
    queryKey: computed(() => getRunnersIdFullQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .runners(toValue(params))
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRunnersIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRunnersIdFullQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runners>['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRunnersIdFullQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .runners(toValue(params))
          .full.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchRunnersIdSchedulingMutationKey() {
  return ['runners', '/runners/{id}/scheduling', 'PATCH'] as const
}

export function getPatchRunnersIdSchedulingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['scheduling']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.runners>['scheduling']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRunnersIdSchedulingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.runners(toValue(params)).scheduling.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRunnersIdScheduling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['scheduling']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runners>['scheduling']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.runners>['scheduling']['patch']>[1]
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
  const mutationDefaults = getPatchRunnersIdSchedulingMutationOptions<TError, TOnMutateResult>(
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

export function getPatchRunnersIdDrainingMutationKey() {
  return ['runners', '/runners/{id}/draining', 'PATCH'] as const
}

export function getPatchRunnersIdDrainingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['draining']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.runners>['draining']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRunnersIdDrainingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.runners(toValue(params)).draining.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRunnersIdDraining<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['draining']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runners>['draining']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.runners>['draining']['patch']>[1]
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
  const mutationDefaults = getPatchRunnersIdDrainingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRunnersHealthcheckMutationKey() {
  return ['runners', '/runners/healthcheck', 'POST'] as const
}

export function getPostRunnersHealthcheckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.healthcheck.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.runners.healthcheck.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.runners.healthcheck.post>[0]
      options?: Parameters<typeof client.runners.healthcheck.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRunnersHealthcheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.runners.healthcheck.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRunnersHealthcheck<
  TError = Exclude<Awaited<ReturnType<typeof client.runners.healthcheck.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.runners.healthcheck.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.runners.healthcheck.post>[0]
            options?: Parameters<typeof client.runners.healthcheck.post>[1]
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
  const mutationDefaults = getPostRunnersHealthcheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxProjectDirQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/project-dir', toValue(params)] as const
}

export function getToolboxSandboxIdToolboxProjectDirQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxProjectDirQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox['project-dir'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxProjectDir<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxProjectDirQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxProjectDirQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox['project-dir'].get({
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

export function getToolboxSandboxIdToolboxUserHomeDirQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/user-home-dir', toValue(params)] as const
}

export function getToolboxSandboxIdToolboxUserHomeDirQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxUserHomeDirQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox['user-home-dir'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxUserHomeDir<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxUserHomeDirQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxUserHomeDirQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox['user-home-dir'].get({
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

export function getToolboxSandboxIdToolboxWorkDirQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/work-dir', toValue(params)] as const
}

export function getToolboxSandboxIdToolboxWorkDirQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxWorkDirQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox['work-dir'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxWorkDir<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxWorkDirQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxWorkDirQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox['work-dir'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files', toValue(params), keyArgs] as const
}

export function getToolboxSandboxIdToolboxFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxFilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteToolboxSandboxIdToolboxFilesMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files', 'DELETE'] as const
}

export function getDeleteToolboxSandboxIdToolboxFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[0]
      options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteToolboxSandboxIdToolboxFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteToolboxSandboxIdToolboxFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[0]
            options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['delete']>[1]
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
  const mutationDefaults = getDeleteToolboxSandboxIdToolboxFilesMutationOptions<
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

export function getToolboxSandboxIdToolboxFilesDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/files/download',
    toValue(params),
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxFilesDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxFilesDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxFilesDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxFilesDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxFilesDownloadQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.files.download.get({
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

export function getPostToolboxSandboxIdToolboxFilesBulkDownloadMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/bulk-download', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxFilesBulkDownloadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxFilesBulkDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files['bulk-download'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxFilesBulkDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-download']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxFilesBulkDownloadMutationOptions<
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

export function getToolboxSandboxIdToolboxFilesFindQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/find', toValue(params), keyArgs] as const
}

export function getToolboxSandboxIdToolboxFilesFindQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxFilesFindQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.find.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxFilesFind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxFilesFindQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxFilesFindQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.files.find.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostToolboxSandboxIdToolboxFilesFolderMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/folder', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxFilesFolderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxFilesFolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.folder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxFilesFolder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['folder']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxFilesFolderMutationOptions<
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

export function getToolboxSandboxIdToolboxFilesInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/info', toValue(params), keyArgs] as const
}

export function getToolboxSandboxIdToolboxFilesInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxFilesInfoQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.info.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxFilesInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxFilesInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxFilesInfoQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.files.info.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostToolboxSandboxIdToolboxFilesMoveMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/move', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxFilesMoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>[0]
      options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxFilesMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxFilesMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['move']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxFilesMoveMutationOptions<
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

export function getPostToolboxSandboxIdToolboxFilesPermissionsMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/permissions', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxFilesPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxFilesPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxFilesPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['permissions']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxFilesPermissionsMutationOptions<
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

export function getPostToolboxSandboxIdToolboxFilesReplaceMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/replace', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxFilesReplaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxFilesReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.replace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxFilesReplace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['replace']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxFilesReplaceMutationOptions<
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

export function getToolboxSandboxIdToolboxFilesSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/search', toValue(params), keyArgs] as const
}

export function getToolboxSandboxIdToolboxFilesSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxFilesSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxFilesSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxFilesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxFilesSearchQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.files.search.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostToolboxSandboxIdToolboxFilesUploadMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/upload', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxFilesUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxFilesUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxFilesUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['upload']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxFilesUploadMutationOptions<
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

export function getPostToolboxSandboxIdToolboxFilesBulkUploadMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/bulk-upload', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxFilesBulkUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxFilesBulkUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.files['bulk-upload'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxFilesBulkUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['files']['bulk-upload']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxFilesBulkUploadMutationOptions<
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

export function getPostToolboxSandboxIdToolboxGitAddMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/add', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxGitAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>[0]
      options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxGitAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxGitAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['add']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxGitAddMutationOptions<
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

export function getToolboxSandboxIdToolboxGitBranchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/branches', toValue(params), keyArgs] as const
}

export function getToolboxSandboxIdToolboxGitBranchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxGitBranchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.branches.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxGitBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxGitBranchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxGitBranchesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.git.branches.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostToolboxSandboxIdToolboxGitBranchesMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/branches', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxGitBranchesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxGitBranchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.branches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxGitBranches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxGitBranchesMutationOptions<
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

export function getDeleteToolboxSandboxIdToolboxGitBranchesMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/branches', 'DELETE'] as const
}

export function getDeleteToolboxSandboxIdToolboxGitBranchesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteToolboxSandboxIdToolboxGitBranchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.branches.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteToolboxSandboxIdToolboxGitBranches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['delete']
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
  const mutationDefaults = getDeleteToolboxSandboxIdToolboxGitBranchesMutationOptions<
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

export function getPostToolboxSandboxIdToolboxGitCloneMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/clone', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxGitCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>[0]
      options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxGitCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxGitClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxGitCloneMutationOptions<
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

export function getPostToolboxSandboxIdToolboxGitCommitMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/commit', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxGitCommitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxGitCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.commit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxGitCommit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxGitCommitMutationOptions<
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

export function getToolboxSandboxIdToolboxGitHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/history', toValue(params), keyArgs] as const
}

export function getToolboxSandboxIdToolboxGitHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxGitHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxGitHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxGitHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxGitHistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.git.history.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostToolboxSandboxIdToolboxGitPullMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/pull', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxGitPullMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>[0]
      options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxGitPullMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.pull.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxGitPull<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxGitPullMutationOptions<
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

export function getPostToolboxSandboxIdToolboxGitPushMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/push', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxGitPushMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>[0]
      options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxGitPushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxGitPush<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxGitPushMutationOptions<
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

export function getPostToolboxSandboxIdToolboxGitCheckoutMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/checkout', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxGitCheckoutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxGitCheckoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.checkout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxGitCheckout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['git']['checkout']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxGitCheckoutMutationOptions<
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

export function getToolboxSandboxIdToolboxGitStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/status', toValue(params), keyArgs] as const
}

export function getToolboxSandboxIdToolboxGitStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxGitStatusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.git.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxGitStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxGitStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxGitStatusQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.git.status.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostToolboxSandboxIdToolboxProcessExecuteMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/execute', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxProcessExecuteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxProcessExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxProcessExecute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['process']['execute']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxProcessExecuteMutationOptions<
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

export function getToolboxSandboxIdToolboxProcessSessionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/session', toValue(params)] as const
}

export function getToolboxSandboxIdToolboxProcessSessionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxProcessSessionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.session.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxProcessSession<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxProcessSessionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.process.session.get({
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

export function getPostToolboxSandboxIdToolboxProcessSessionMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/session', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxProcessSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxProcessSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.session.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxProcessSession<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['process']['session']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxProcessSessionMutationOptions<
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

export function getToolboxSandboxIdToolboxProcessSessionSessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getToolboxSandboxIdToolboxProcessSessionSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxProcessSessionSessionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.session(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxProcessSessionSessionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolbox>['toolbox']['process']['session']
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
                  ReturnType<typeof client.toolbox>['toolbox']['process']['session']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionSessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxProcessSessionSessionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.process.session(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteToolboxSandboxIdToolboxProcessSessionSessionIdMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}', 'DELETE'] as const
}

export function getDeleteToolboxSandboxIdToolboxProcessSessionSessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteToolboxSandboxIdToolboxProcessSessionSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.session(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteToolboxSandboxIdToolboxProcessSessionSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolbox>['toolbox']['process']['session']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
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
  const mutationDefaults = getDeleteToolboxSandboxIdToolboxProcessSessionSessionIdMutationOptions<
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

export function getPostToolboxSandboxIdToolboxProcessSessionSessionIdExecMutationKey() {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/exec',
    'POST',
  ] as const
}

export function getPostToolboxSandboxIdToolboxProcessSessionSessionIdExecMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['process']['session']
        >['exec']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['session']
          >['exec']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['process']['session']
        >['exec']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['process']['session']
        >['exec']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxProcessSessionSessionIdExecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.session(toValue(params2))
        .exec.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxProcessSessionSessionIdExec<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['process']['session']
        >['exec']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolbox>['toolbox']['process']['session']
                >['exec']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['exec']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['session']
              >['exec']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxProcessSessionSessionIdExecMutationOptions<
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

export function getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >[0]
  >,
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/command/{commandId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.session(toValue(params2))
        .command(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolbox>['toolbox']['process']['session']
                  >['command']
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
                  ReturnType<
                    ReturnType<typeof client.toolbox>['toolbox']['process']['session']
                  >['command']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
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
        getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.process.session(toValue(params2))
          .command(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >['logs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/command/{commandId}/logs',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >['logs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.session(toValue(params2))
        .command(toValue(params3))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
        >['logs']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
        >['logs']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolbox>['toolbox']['process']['session']
                  >['command']
                >['logs']['get']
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
                  ReturnType<
                    ReturnType<typeof client.toolbox>['toolbox']['process']['session']
                  >['command']
                >['logs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
      >['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.process.session(toValue(params2))
          .command(toValue(params3))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxProcessPtyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/pty', toValue(params)] as const
}

export function getToolboxSandboxIdToolboxProcessPtyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxProcessPtyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.pty.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxProcessPty<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxProcessPtyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxProcessPtyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.process.pty.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostToolboxSandboxIdToolboxProcessPtyMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/pty', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxProcessPtyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxProcessPtyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.pty.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxProcessPty<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxProcessPtyMutationOptions<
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

export function getToolboxSandboxIdToolboxProcessPtySessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0]
  >,
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getToolboxSandboxIdToolboxProcessPtySessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxProcessPtySessionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.pty(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxProcessPtySessionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxProcessPtySessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxProcessPtySessionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.process.pty(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteToolboxSandboxIdToolboxProcessPtySessionIdMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}', 'DELETE'] as const
}

export function getDeleteToolboxSandboxIdToolboxProcessPtySessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteToolboxSandboxIdToolboxProcessPtySessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.pty(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteToolboxSandboxIdToolboxProcessPtySessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['delete']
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
  const mutationDefaults = getDeleteToolboxSandboxIdToolboxProcessPtySessionIdMutationOptions<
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

export function getPostToolboxSandboxIdToolboxProcessPtySessionIdResizeMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}/resize', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxProcessPtySessionIdResizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['resize']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
          >['resize']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['resize']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['resize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxProcessPtySessionIdResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.process.pty(toValue(params2))
        .resize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxProcessPtySessionIdResize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['resize']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
                >['resize']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
              >['resize']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['process']['pty']
              >['resize']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxProcessPtySessionIdResizeMutationOptions<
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

export function getPostToolboxSandboxIdToolboxLspCompletionsMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/completions', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxLspCompletionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxLspCompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.lsp.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxLspCompletions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['completions']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxLspCompletionsMutationOptions<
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

export function getPostToolboxSandboxIdToolboxLspDidCloseMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/did-close', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxLspDidCloseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxLspDidCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.lsp['did-close'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxLspDidClose<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-close']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxLspDidCloseMutationOptions<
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

export function getPostToolboxSandboxIdToolboxLspDidOpenMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/did-open', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxLspDidOpenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxLspDidOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.lsp['did-open'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxLspDidOpen<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['did-open']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxLspDidOpenMutationOptions<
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

export function getToolboxSandboxIdToolboxLspDocumentSymbolsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/lsp/document-symbols',
    toValue(params),
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxLspDocumentSymbolsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxLspDocumentSymbolsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.lsp['document-symbols'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxLspDocumentSymbols<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxLspDocumentSymbolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxLspDocumentSymbolsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.lsp['document-symbols'].get({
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

export function getPostToolboxSandboxIdToolboxLspStartMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/start', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxLspStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxLspStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.lsp.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxLspStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxLspStartMutationOptions<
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

export function getPostToolboxSandboxIdToolboxLspStopMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/stop', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxLspStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxLspStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.lsp.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxLspStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxLspStopMutationOptions<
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

export function getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/lsp/workspace-symbols',
    toValue(params),
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.lsp['workspace-symbols'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxLspWorkspaceSymbols<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.lsp['workspace-symbols'].get({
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

export function getPostToolboxSandboxIdToolboxComputeruseStartMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/start', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['start']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxComputeruseStartMutationOptions<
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

export function getPostToolboxSandboxIdToolboxComputeruseStopMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/stop', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['stop']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxComputeruseStopMutationOptions<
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

export function getToolboxSandboxIdToolboxComputeruseStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/status', toValue(params)] as const
}

export function getToolboxSandboxIdToolboxComputeruseStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxComputeruseStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxComputeruseStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.status.get({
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

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.process(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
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
                  ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.process(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartMutationKey() {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/restart',
    'POST',
  ] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['restart']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
          >['restart']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['restart']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['restart']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.process(toValue(params2))
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['restart']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
                >['restart']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
              >['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
              >['restart']['post']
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
    getPostToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartMutationOptions<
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

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/logs',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
    >['logs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.process(toValue(params2))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['logs']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['logs']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
                >['logs']['get']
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
                  ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
                >['logs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
      >['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.process(toValue(params2))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/errors',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
    >['errors']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.process(toValue(params2))
        .errors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['errors']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
        >['errors']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
                >['errors']['get']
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
                  ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
                >['errors']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
      >['errors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.process(toValue(params2))
          .errors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseMousePositionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/mouse/position',
    toValue(params),
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseMousePositionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxComputeruseMousePositionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.mouse.position.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseMousePosition<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['mouse']['position']['get']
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
                  typeof client.toolbox
                >['toolbox']['computeruse']['mouse']['position']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseMousePositionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxComputeruseMousePositionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.mouse.position.get({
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

export function getPostToolboxSandboxIdToolboxComputeruseMouseMoveMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/move', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseMouseMoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseMouseMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.mouse.move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseMouseMove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['move']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxComputeruseMouseMoveMutationOptions<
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

export function getPostToolboxSandboxIdToolboxComputeruseMouseClickMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/click', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseMouseClickMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseMouseClickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.mouse.click.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseMouseClick<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['mouse']['click']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['click']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxComputeruseMouseClickMutationOptions<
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

export function getPostToolboxSandboxIdToolboxComputeruseMouseDragMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/drag', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseMouseDragMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseMouseDragMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.mouse.drag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseMouseDrag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['drag']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxComputeruseMouseDragMutationOptions<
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

export function getPostToolboxSandboxIdToolboxComputeruseMouseScrollMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/scroll', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseMouseScrollMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseMouseScrollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.mouse.scroll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseMouseScroll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['mouse']['scroll']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['scroll']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxComputeruseMouseScrollMutationOptions<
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

export function getPostToolboxSandboxIdToolboxComputeruseKeyboardTypeMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/type', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseKeyboardTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseKeyboardTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.keyboard.type.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseKeyboardType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['keyboard']['type']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.toolbox
              >['toolbox']['computeruse']['keyboard']['type']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.toolbox
              >['toolbox']['computeruse']['keyboard']['type']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxComputeruseKeyboardTypeMutationOptions<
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

export function getPostToolboxSandboxIdToolboxComputeruseKeyboardKeyMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/key', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseKeyboardKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseKeyboardKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.keyboard.key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseKeyboardKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['keyboard']['key']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['key']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxComputeruseKeyboardKeyMutationOptions<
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

export function getPostToolboxSandboxIdToolboxComputeruseKeyboardHotkeyMutationKey() {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/hotkey', 'POST'] as const
}

export function getPostToolboxSandboxIdToolboxComputeruseKeyboardHotkeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolboxSandboxIdToolboxComputeruseKeyboardHotkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.keyboard.hotkey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolboxSandboxIdToolboxComputeruseKeyboardHotkey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['hotkey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['keyboard']['hotkey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.toolbox
              >['toolbox']['computeruse']['keyboard']['hotkey']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.toolbox
              >['toolbox']['computeruse']['keyboard']['hotkey']['post']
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
  const mutationDefaults = getPostToolboxSandboxIdToolboxComputeruseKeyboardHotkeyMutationOptions<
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

export function getToolboxSandboxIdToolboxComputeruseScreenshotQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot',
    toValue(params),
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxComputeruseScreenshotQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.screenshot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseScreenshot<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxComputeruseScreenshotQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.screenshot.get({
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

export function getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/region',
    toValue(params),
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.screenshot.region.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseScreenshotRegion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['screenshot']['region']['get']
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
                  typeof client.toolbox
                >['toolbox']['computeruse']['screenshot']['region']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.screenshot.region.get({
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

export function getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['compressed']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/compressed',
    toValue(params),
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['compressed']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.screenshot.compressed.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseScreenshotCompressed<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.toolbox
        >['toolbox']['computeruse']['screenshot']['compressed']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.toolbox
        >['toolbox']['computeruse']['screenshot']['compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['screenshot']['compressed']['get']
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
                  typeof client.toolbox
                >['toolbox']['computeruse']['screenshot']['compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['compressed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.screenshot.compressed.get({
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

export function getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<
    ReturnType<
      typeof client.toolbox
    >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/region/compressed',
    toValue(params),
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: Parameters<
    ReturnType<
      typeof client.toolbox
    >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.screenshot.region.compressed.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.toolbox
        >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.toolbox
        >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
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
                  typeof client.toolbox
                >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.toolbox
      >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.screenshot.region.compressed.get({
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

export function getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/display/info',
    toValue(params),
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.display.info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseDisplayInfo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['display']['info']['get']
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
                  typeof client.toolbox
                >['toolbox']['computeruse']['display']['info']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.display.info.get({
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

export function getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/display/windows',
    toValue(params),
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .toolbox(toValue(params))
        .toolbox.computeruse.display.windows.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useToolboxSandboxIdToolboxComputeruseDisplayWindows<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.toolbox>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.toolbox
                >['toolbox']['computeruse']['display']['windows']['get']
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
                  typeof client.toolbox
                >['toolbox']['computeruse']['display']['windows']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .toolbox(toValue(params))
          .toolbox.computeruse.display.windows.get({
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

export function getSnapshotsQueryKey(options?: Parameters<typeof client.snapshots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots', keyArgs] as const
}

export function getSnapshotsQueryOptions(options?: Parameters<typeof client.snapshots.get>[0]) {
  return {
    queryKey: getSnapshotsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.snapshots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSnapshots<
  TData = Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
          ReturnType<typeof getSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.snapshots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSnapshotsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.snapshots.get({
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

export function getPostSnapshotsMutationKey() {
  return ['snapshots', '/snapshots', 'POST'] as const
}

export function getPostSnapshotsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.snapshots.post>[0]
      options?: Parameters<typeof client.snapshots.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snapshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSnapshots<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.snapshots.post>[0]
            options?: Parameters<typeof client.snapshots.post>[1]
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
  const mutationDefaults = getPostSnapshotsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSnapshotsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
) {
  return ['snapshots', '/snapshots/{id}', toValue(params)] as const
}

export function getSnapshotsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: Parameters<ReturnType<typeof client.snapshots>['get']>[0],
) {
  return {
    queryKey: computed(() => getSnapshotsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .snapshots(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSnapshotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSnapshotsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSnapshotsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .snapshots(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSnapshotsIdMutationKey() {
  return ['snapshots', '/snapshots/{id}', 'DELETE'] as const
}

export function getDeleteSnapshotsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.snapshots>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.snapshots>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSnapshotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snapshots(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSnapshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.snapshots>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.snapshots>['delete']>[1]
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
  const mutationDefaults = getDeleteSnapshotsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSnapshotsIdBuildLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: Parameters<ReturnType<typeof client.snapshots>['build-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots/{id}/build-logs', toValue(params), keyArgs] as const
}

export function getSnapshotsIdBuildLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: Parameters<ReturnType<typeof client.snapshots>['build-logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getSnapshotsIdBuildLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .snapshots(toValue(params))
        ['build-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSnapshotsIdBuildLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSnapshotsIdBuildLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshots>['build-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSnapshotsIdBuildLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .snapshots(toValue(params))
          ['build-logs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSnapshotsIdBuildLogsUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
) {
  return ['snapshots', '/snapshots/{id}/build-logs-url', toValue(params)] as const
}

export function getSnapshotsIdBuildLogsUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: Parameters<ReturnType<typeof client.snapshots>['build-logs-url']['get']>[0],
) {
  return {
    queryKey: computed(() => getSnapshotsIdBuildLogsUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .snapshots(toValue(params))
        ['build-logs-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSnapshotsIdBuildLogsUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSnapshotsIdBuildLogsUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshots>['build-logs-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSnapshotsIdBuildLogsUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .snapshots(toValue(params))
          ['build-logs-url'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSnapshotsIdActivateMutationKey() {
  return ['snapshots', '/snapshots/{id}/activate', 'POST'] as const
}

export function getPostSnapshotsIdActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnapshotsIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snapshots(toValue(params)).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSnapshotsIdActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['activate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.snapshots>['activate']['post']>[1]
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
  const mutationDefaults = getPostSnapshotsIdActivateMutationOptions<TError, TOnMutateResult>(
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

export function getPostSnapshotsIdDeactivateMutationKey() {
  return ['snapshots', '/snapshots/{id}/deactivate', 'POST'] as const
}

export function getPostSnapshotsIdDeactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots>['deactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnapshotsIdDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snapshots(toValue(params)).deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSnapshotsIdDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.snapshots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['deactivate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.snapshots>['deactivate']['post']>[1]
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
  const mutationDefaults = getPostSnapshotsIdDeactivateMutationOptions<TError, TOnMutateResult>(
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

export function getPreviewSandboxIdPublicQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
) {
  return ['preview', '/preview/{sandboxId}/public', toValue(params)] as const
}

export function getPreviewSandboxIdPublicQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  options?: Parameters<ReturnType<typeof client.preview>['public']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreviewSandboxIdPublicQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preview(toValue(params))
        .public.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreviewSandboxIdPublic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreviewSandboxIdPublicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preview>['public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreviewSandboxIdPublicQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preview(toValue(params))
          .public.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreviewSandboxIdValidateAuthTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>['validate']>[0]>,
) {
  return [
    'preview',
    '/preview/{sandboxId}/validate/{authToken}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPreviewSandboxIdValidateAuthTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>['validate']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPreviewSandboxIdValidateAuthTokenQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preview(toValue(params))
        .validate(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreviewSandboxIdValidateAuthToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>['validate']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreviewSandboxIdValidateAuthTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreviewSandboxIdValidateAuthTokenQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preview(toValue(params))
          .validate(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreviewSandboxIdAccessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
) {
  return ['preview', '/preview/{sandboxId}/access', toValue(params)] as const
}

export function getPreviewSandboxIdAccessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  options?: Parameters<ReturnType<typeof client.preview>['access']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreviewSandboxIdAccessQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preview(toValue(params))
        .access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreviewSandboxIdAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreviewSandboxIdAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preview>['access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreviewSandboxIdAccessQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preview(toValue(params))
          .access.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreviewSignedPreviewTokenPortSandboxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>>[0]>,
) {
  return [
    'preview',
    '/preview/{signedPreviewToken}/{port}/sandbox-id',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPreviewSignedPreviewTokenPortSandboxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreviewSignedPreviewTokenPortSandboxIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preview(toValue(params))(toValue(params2))
        ['sandbox-id'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreviewSignedPreviewTokenPortSandboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreviewSignedPreviewTokenPortSandboxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreviewSignedPreviewTokenPortSandboxIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preview(toValue(params))(toValue(params2))
          ['sandbox-id'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVolumesQueryKey(options?: Parameters<typeof client.volumes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['volumes', '/volumes', keyArgs] as const
}

export function getVolumesQueryOptions(options?: Parameters<typeof client.volumes.get>[0]) {
  return {
    queryKey: getVolumesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.volumes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVolumes<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
          ReturnType<typeof getVolumesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVolumesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.volumes.get({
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

export function getPostVolumesMutationKey() {
  return ['volumes', '/volumes', 'POST'] as const
}

export function getPostVolumesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.volumes.post>[0]
      options?: Parameters<typeof client.volumes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.volumes.post>[0]
            options?: Parameters<typeof client.volumes.post>[1]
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
  const mutationDefaults = getPostVolumesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVolumesVolumeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>,
) {
  return ['volumes', '/volumes/{volumeId}', toValue(params)] as const
}

export function getVolumesVolumeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>,
  options?: Parameters<ReturnType<typeof client.volumes>['get']>[0],
) {
  return {
    queryKey: computed(() => getVolumesVolumeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .volumes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVolumesVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVolumesVolumeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.volumes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVolumesVolumeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .volumes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteVolumesVolumeIdMutationKey() {
  return ['volumes', '/volumes/{volumeId}', 'DELETE'] as const
}

export function getDeleteVolumesVolumeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.volumes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.volumes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVolumesVolumeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVolumesVolumeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.volumes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.volumes>['delete']>[1]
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
  const mutationDefaults = getDeleteVolumesVolumeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVolumesByNameNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.volumes)['by-name']>[0]>,
) {
  return ['volumes', '/volumes/by-name/{name}', toValue(params)] as const
}

export function getVolumesByNameNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.volumes)['by-name']>[0]>,
  options?: Parameters<ReturnType<(typeof client.volumes)['by-name']>['get']>[0],
) {
  return {
    queryKey: computed(() => getVolumesByNameNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.volumes['by-name'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVolumesByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.volumes)['by-name']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVolumesByNameNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.volumes)['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVolumesByNameNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.volumes['by-name'](toValue(params)).get({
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

export function getJobsQueryKey(options?: Parameters<typeof client.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs', keyArgs] as const
}

export function getJobsQueryOptions(options?: Parameters<typeof client.jobs.get>[0]) {
  return {
    queryKey: getJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.jobs.get({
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

export function getJobsPollQueryKey(options?: Parameters<typeof client.jobs.poll.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs/poll', keyArgs] as const
}

export function getJobsPollQueryOptions(options?: Parameters<typeof client.jobs.poll.get>[0]) {
  return {
    queryKey: getJobsPollQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.jobs.poll.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJobsPoll<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.poll.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
          ReturnType<typeof getJobsPollQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.poll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJobsPollQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.jobs.poll.get({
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

export function getJobsJobIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return ['jobs', '/jobs/{jobId}', toValue(params)] as const
}

export function getJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostJobsJobIdStatusMutationKey() {
  return ['jobs', '/jobs/{jobId}/status', 'POST'] as const
}

export function getPostJobsJobIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['status']['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsJobIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(toValue(params)).status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsJobIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['status']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.jobs>['status']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['status']['post']>[1]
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
  const mutationDefaults = getPostJobsJobIdStatusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDockerRegistryQueryKey() {
  return ['docker-registry', '/docker-registry'] as const
}

export function getDockerRegistryQueryOptions(
  options?: Parameters<(typeof client)['docker-registry']['get']>[0],
) {
  return {
    queryKey: getDockerRegistryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['docker-registry'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDockerRegistry<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['docker-registry']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDockerRegistryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['docker-registry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDockerRegistryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['docker-registry'].get({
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

export function getPostDockerRegistryMutationKey() {
  return ['docker-registry', '/docker-registry', 'POST'] as const
}

export function getPostDockerRegistryMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['docker-registry']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['docker-registry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['docker-registry']['post']>[0]
      options?: Parameters<(typeof client)['docker-registry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDockerRegistryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['docker-registry'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDockerRegistry<
  TError = Exclude<Awaited<ReturnType<(typeof client)['docker-registry']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['docker-registry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['docker-registry']['post']>[0]
            options?: Parameters<(typeof client)['docker-registry']['post']>[1]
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
  const mutationDefaults = getPostDockerRegistryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDockerRegistryRegistryPushAccessQueryKey(
  options?: Parameters<(typeof client)['docker-registry']['registry-push-access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docker-registry', '/docker-registry/registry-push-access', keyArgs] as const
}

export function getDockerRegistryRegistryPushAccessQueryOptions(
  options?: Parameters<(typeof client)['docker-registry']['registry-push-access']['get']>[0],
) {
  return {
    queryKey: getDockerRegistryRegistryPushAccessQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['docker-registry']['registry-push-access'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDockerRegistryRegistryPushAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDockerRegistryRegistryPushAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['docker-registry']['registry-push-access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDockerRegistryRegistryPushAccessQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['docker-registry']['registry-push-access'].get({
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

export function getDockerRegistryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['docker-registry']>[0]>,
) {
  return ['docker-registry', '/docker-registry/{id}', toValue(params)] as const
}

export function getDockerRegistryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['docker-registry']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['docker-registry']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDockerRegistryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['docker-registry'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDockerRegistryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['docker-registry']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDockerRegistryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['docker-registry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDockerRegistryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['docker-registry'](toValue(params)).get({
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

export function getDeleteDockerRegistryIdMutationKey() {
  return ['docker-registry', '/docker-registry/{id}', 'DELETE'] as const
}

export function getDeleteDockerRegistryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['docker-registry']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDockerRegistryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['docker-registry'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDockerRegistryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['docker-registry']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['docker-registry']>['delete']>[1]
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
  const mutationDefaults = getDeleteDockerRegistryIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDockerRegistryIdMutationKey() {
  return ['docker-registry', '/docker-registry/{id}', 'PATCH'] as const
}

export function getPatchDockerRegistryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['docker-registry']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDockerRegistryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['docker-registry'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDockerRegistryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['docker-registry']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['docker-registry']>['patch']>[1]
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
  const mutationDefaults = getPatchDockerRegistryIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminRunnersQueryKey(options?: Parameters<typeof client.admin.runners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/runners', keyArgs] as const
}

export function getAdminRunnersQueryOptions(
  options?: Parameters<typeof client.admin.runners.get>[0],
) {
  return {
    queryKey: getAdminRunnersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.runners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminRunners<
  TData = Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.runners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminRunnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminRunnersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.runners.get({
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

export function getPostAdminRunnersMutationKey() {
  return ['admin', '/admin/runners', 'POST'] as const
}

export function getPostAdminRunnersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.runners.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.runners.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.runners.post>[0]
      options?: Parameters<typeof client.admin.runners.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRunnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.runners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRunners<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.runners.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.runners.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.runners.post>[0]
            options?: Parameters<typeof client.admin.runners.post>[1]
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
  const mutationDefaults = getPostAdminRunnersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminRunnersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.runners>[0]>,
) {
  return ['admin', '/admin/runners/{id}', toValue(params)] as const
}

export function getAdminRunnersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.runners>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.runners>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminRunnersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .runners(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminRunnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.runners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminRunnersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.runners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminRunnersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .runners(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAdminRunnersIdMutationKey() {
  return ['admin', '/admin/runners/{id}', 'DELETE'] as const
}

export function getDeleteAdminRunnersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.runners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.runners>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRunnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.runners(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminRunnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.runners>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.runners>['delete']>[1]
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
  const mutationDefaults = getDeleteAdminRunnersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAdminRunnersIdSchedulingMutationKey() {
  return ['admin', '/admin/runners/{id}/scheduling', 'PATCH'] as const
}

export function getPatchAdminRunnersIdSchedulingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['scheduling']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.runners>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.runners>['scheduling']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminRunnersIdSchedulingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .runners(toValue(params))
        .scheduling.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdminRunnersIdScheduling<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['scheduling']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.runners>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.runners>['scheduling']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.runners>['scheduling']['patch']>[1]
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
  const mutationDefaults = getPatchAdminRunnersIdSchedulingMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdminSandboxSandboxIdRecoverMutationKey() {
  return ['admin', '/admin/sandbox/{sandboxId}/recover', 'POST'] as const
}

export function getPostAdminSandboxSandboxIdRecoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sandbox>['recover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.sandbox>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.sandbox>['recover']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminSandboxSandboxIdRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .sandbox(toValue(params))
        .recover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminSandboxSandboxIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sandbox>['recover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.sandbox>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sandbox>['recover']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[0]
            options?: Parameters<ReturnType<typeof client.admin.sandbox>['recover']['post']>[1]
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
  const mutationDefaults = getPostAdminSandboxSandboxIdRecoverMutationOptions<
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

export function getAdminUsersQueryKey() {
  return ['admin', '/admin/users'] as const
}

export function getAdminUsersQueryOptions(options?: Parameters<typeof client.admin.users.get>[0]) {
  return {
    queryKey: getAdminUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.users.get({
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

export function getPostAdminUsersMutationKey() {
  return ['admin', '/admin/users', 'POST'] as const
}

export function getPostAdminUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.users.post>[0]
      options?: Parameters<typeof client.admin.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.users.post>[0]
            options?: Parameters<typeof client.admin.users.post>[1]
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
  const mutationDefaults = getPostAdminUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsersIdRegenerateKeyPairMutationKey() {
  return ['admin', '/admin/users/{id}/regenerate-key-pair', 'POST'] as const
}

export function getPostAdminUsersIdRegenerateKeyPairMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersIdRegenerateKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .users(toValue(params))
        ['regenerate-key-pair'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersIdRegenerateKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']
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
  const mutationDefaults = getPostAdminUsersIdRegenerateKeyPairMutationOptions<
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

export function getAdminUsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
) {
  return ['admin', '/admin/users/{id}', toValue(params)] as const
}

export function getAdminUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminUsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminUsersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAdminWebhooksOrganizationsOrganizationIdSendMutationKey() {
  return ['admin', '/admin/webhooks/organizations/{organizationId}/send', 'POST'] as const
}

export function getPostAdminWebhooksOrganizationsOrganizationIdSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.webhooks.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.admin.webhooks.organizations>['send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminWebhooksOrganizationsOrganizationIdSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.webhooks
        .organizations(toValue(params))
        .send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminWebhooksOrganizationsOrganizationIdSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.webhooks.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['send']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.admin.webhooks.organizations>['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.webhooks.organizations>['send']['post']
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
  const mutationDefaults = getPostAdminWebhooksOrganizationsOrganizationIdSendMutationOptions<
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

export function getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.webhooks.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0]
  >,
) {
  return [
    'admin',
    '/admin/webhooks/organizations/{organizationId}/messages/{messageId}/attempts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.webhooks.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.webhooks.organizations>['messages']
    >['attempts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.webhooks
        .organizations(toValue(params))
        .messages(toValue(params2))
        .attempts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.webhooks.organizations>['messages']
        >['attempts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.admin.webhooks.organizations>['messages']
        >['attempts']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.webhooks.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.admin.webhooks.organizations>['messages']
                >['attempts']['get']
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
                  ReturnType<typeof client.admin.webhooks.organizations>['messages']
                >['attempts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.admin.webhooks.organizations>['messages']
      >['attempts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.webhooks
          .organizations(toValue(params))
          .messages(toValue(params2))
          .attempts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdminWebhooksStatusQueryKey() {
  return ['admin', '/admin/webhooks/status'] as const
}

export function getAdminWebhooksStatusQueryOptions(
  options?: Parameters<typeof client.admin.webhooks.status.get>[0],
) {
  return {
    queryKey: getAdminWebhooksStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.webhooks.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminWebhooksStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.webhooks.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.webhooks.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admin.webhooks.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminWebhooksStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.webhooks.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminWebhooksStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.webhooks.status.get({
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

export function getPostAdminWebhooksOrganizationsOrganizationIdInitializeMutationKey() {
  return ['admin', '/admin/webhooks/organizations/{organizationId}/initialize', 'POST'] as const
}

export function getPostAdminWebhooksOrganizationsOrganizationIdInitializeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.webhooks.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminWebhooksOrganizationsOrganizationIdInitializeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.webhooks
        .organizations(toValue(params))
        .initialize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminWebhooksOrganizationsOrganizationIdInitialize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.webhooks.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.webhooks.organizations>['initialize']['post']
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
  const mutationDefaults = getPostAdminWebhooksOrganizationsOrganizationIdInitializeMutationOptions<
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

export function getPostAdminDockerRegistryIdSetDefaultMutationKey() {
  return ['admin', '/admin/docker-registry/{id}/set-default', 'POST'] as const
}

export function getPostAdminDockerRegistryIdSetDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.admin)['docker-registry']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDockerRegistryIdSetDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['docker-registry'](toValue(params))[
        'set-default'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDockerRegistryIdSetDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.admin)['docker-registry']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.admin)['docker-registry']>['set-default']['post']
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
  const mutationDefaults = getPostAdminDockerRegistryIdSetDefaultMutationOptions<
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

export function getAdminSnapshotsCanCleanupImageQueryKey(
  options: Parameters<(typeof client.admin.snapshots)['can-cleanup-image']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/snapshots/can-cleanup-image', keyArgs] as const
}

export function getAdminSnapshotsCanCleanupImageQueryOptions(
  options: Parameters<(typeof client.admin.snapshots)['can-cleanup-image']['get']>[0],
) {
  return {
    queryKey: getAdminSnapshotsCanCleanupImageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.snapshots['can-cleanup-image'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminSnapshotsCanCleanupImage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminSnapshotsCanCleanupImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.admin.snapshots)['can-cleanup-image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminSnapshotsCanCleanupImageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.snapshots['can-cleanup-image'].get({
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

export function getPatchAdminSnapshotsIdGeneralMutationKey() {
  return ['admin', '/admin/snapshots/{id}/general', 'PATCH'] as const
}

export function getPatchAdminSnapshotsIdGeneralMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.snapshots>['general']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.snapshots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.snapshots>['general']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminSnapshotsIdGeneralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .snapshots(toValue(params))
        .general.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdminSnapshotsIdGeneral<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.snapshots>['general']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.snapshots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.snapshots>['general']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.admin.snapshots>['general']['patch']>[1]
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
  const mutationDefaults = getPatchAdminSnapshotsIdGeneralMutationOptions<TError, TOnMutateResult>(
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

export function getAdminAuditQueryKey(options?: Parameters<typeof client.admin.audit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/audit', keyArgs] as const
}

export function getAdminAuditQueryOptions(options?: Parameters<typeof client.admin.audit.get>[0]) {
  return {
    queryKey: getAdminAuditQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.audit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminAudit<
  TData = Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.audit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminAuditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.audit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminAuditQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.audit.get({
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

export function getPostAdminOrganizationsOrganizationIdQuotaRegionIdMutationKey() {
  return ['admin', '/admin/organizations/{organizationId}/quota/{regionId}', 'POST'] as const
}

export function getPostAdminOrganizationsOrganizationIdQuotaRegionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOrganizationsOrganizationIdQuotaRegionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .organizations(toValue(params))
        .quota(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminOrganizationsOrganizationIdQuotaRegionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['post']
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
  const mutationDefaults = getPostAdminOrganizationsOrganizationIdQuotaRegionIdMutationOptions<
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

export function getPatchAdminOrganizationsOrganizationIdQuotaRegionIdMutationKey() {
  return ['admin', '/admin/organizations/{organizationId}/quota/{regionId}', 'PATCH'] as const
}

export function getPatchAdminOrganizationsOrganizationIdQuotaRegionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminOrganizationsOrganizationIdQuotaRegionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .organizations(toValue(params))
        .quota(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdminOrganizationsOrganizationIdQuotaRegionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.organizations>['quota']>['patch']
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
  const mutationDefaults = getPatchAdminOrganizationsOrganizationIdQuotaRegionIdMutationOptions<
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

export function getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0]
  >,
) {
  return [
    'admin',
    '/admin/organizations/{organizationId}/quota/{regionId}/{sandboxClass}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .organizations(toValue(params))
        .quota(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.admin.organizations>['quota']>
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
                  ReturnType<ReturnType<typeof client.admin.organizations>['quota']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .organizations(toValue(params))
          .quota(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassMutationKey() {
  return [
    'admin',
    '/admin/organizations/{organizationId}/quota/{regionId}/{sandboxClass}',
    'DELETE',
  ] as const
}

export function getDeleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .organizations(toValue(params))
        .quota(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.admin.organizations>['quota']>
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.organizations>['quota']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.admin.organizations>['quota']>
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
    getDeleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassMutationOptions<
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

export function getPostWebhooksOrganizationsOrganizationIdAppPortalAccessMutationKey() {
  return ['webhooks', '/webhooks/organizations/{organizationId}/app-portal-access', 'POST'] as const
}

export function getPostWebhooksOrganizationsOrganizationIdAppPortalAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksOrganizationsOrganizationIdAppPortalAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks
        .organizations(toValue(params))
        ['app-portal-access'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksOrganizationsOrganizationIdAppPortalAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webhooks.organizations>['app-portal-access']['post']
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
  const mutationDefaults = getPostWebhooksOrganizationsOrganizationIdAppPortalAccessMutationOptions<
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

export function getWebhooksOrganizationsOrganizationIdInitializationStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.organizations>[0]>,
) {
  return [
    'webhooks',
    '/webhooks/organizations/{organizationId}/initialization-status',
    toValue(params),
  ] as const
}

export function getWebhooksOrganizationsOrganizationIdInitializationStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWebhooksOrganizationsOrganizationIdInitializationStatusQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks
        .organizations(toValue(params))
        ['initialization-status'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksOrganizationsOrganizationIdInitializationStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksOrganizationsOrganizationIdInitializationStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWebhooksOrganizationsOrganizationIdInitializationStatusQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks
          .organizations(toValue(params))
          ['initialization-status'].get({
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

export function getPostWebhooksOrganizationsOrganizationIdInitializeMutationKey() {
  return ['webhooks', '/webhooks/organizations/{organizationId}/initialize', 'POST'] as const
}

export function getPostWebhooksOrganizationsOrganizationIdInitializeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.webhooks.organizations>['initialize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksOrganizationsOrganizationIdInitializeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks
        .organizations(toValue(params))
        .initialize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksOrganizationsOrganizationIdInitialize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.webhooks.organizations>['initialize']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.webhooks.organizations>['initialize']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webhooks.organizations>['initialize']['post']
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
  const mutationDefaults = getPostWebhooksOrganizationsOrganizationIdInitializeMutationOptions<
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

export function getPostWebhooksOrganizationsOrganizationIdRefreshEndpointsMutationKey() {
  return ['webhooks', '/webhooks/organizations/{organizationId}/refresh-endpoints', 'POST'] as const
}

export function getPostWebhooksOrganizationsOrganizationIdRefreshEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksOrganizationsOrganizationIdRefreshEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks
        .organizations(toValue(params))
        ['refresh-endpoints'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksOrganizationsOrganizationIdRefreshEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.webhooks.organizations>['refresh-endpoints']['post']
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
    getPostWebhooksOrganizationsOrganizationIdRefreshEndpointsMutationOptions<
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

export function getAuditOrganizationsOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.audit.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.audit.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/organizations/{organizationId}', toValue(params), keyArgs] as const
}

export function getAuditOrganizationsOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.audit.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.audit.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuditOrganizationsOrganizationIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.audit
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAuditOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.audit.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuditOrganizationsOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAuditOrganizationsOrganizationIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.audit
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getObjectStoragePushAccessQueryKey() {
  return ['object-storage', '/object-storage/push-access'] as const
}

export function getObjectStoragePushAccessQueryOptions(
  options?: Parameters<(typeof client)['object-storage']['push-access']['get']>[0],
) {
  return {
    queryKey: getObjectStoragePushAccessQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['object-storage']['push-access'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useObjectStoragePushAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getObjectStoragePushAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['object-storage']['push-access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getObjectStoragePushAccessQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['object-storage']['push-access'].get({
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

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getHealthReadyQueryKey() {
  return ['health', '/health/ready'] as const
}

export function getHealthReadyQueryOptions(
  options?: Parameters<typeof client.health.ready.get>[0],
) {
  return {
    queryKey: getHealthReadyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthReadyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthReadyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.ready.get({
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

export function getSandboxSandboxIdTelemetryLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/logs', toValue(params), keyArgs] as const
}

export function getSandboxSandboxIdTelemetryLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdTelemetryLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .telemetry.logs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdTelemetryLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdTelemetryLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdTelemetryLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .telemetry.logs.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxSandboxIdTelemetryTracesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/traces', toValue(params), keyArgs] as const
}

export function getSandboxSandboxIdTelemetryTracesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdTelemetryTracesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .telemetry.traces.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdTelemetryTraces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdTelemetryTracesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdTelemetryTracesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .telemetry.traces.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxSandboxIdTelemetryTracesTraceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0]
  >,
) {
  return [
    'sandbox',
    '/sandbox/{sandboxId}/telemetry/traces/{traceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSandboxSandboxIdTelemetryTracesTraceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdTelemetryTracesTraceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .telemetry.traces(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdTelemetryTracesTraceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdTelemetryTracesTraceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdTelemetryTracesTraceIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .telemetry.traces(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxSandboxIdTelemetryMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/metrics', toValue(params), keyArgs] as const
}

export function getSandboxSandboxIdTelemetryMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxSandboxIdTelemetryMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandbox(toValue(params))
        .telemetry.metrics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxSandboxIdTelemetryMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandbox>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxSandboxIdTelemetryMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxSandboxIdTelemetryMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandbox(toValue(params))
          .telemetry.metrics.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
