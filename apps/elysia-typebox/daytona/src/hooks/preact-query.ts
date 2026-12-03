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

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiKeysQueryKey() {
  return ['api-keys', '/api-keys'] as const
}

export function getApiKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['api-keys']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysQueryKey>
  >({
    queryKey: getApiKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['api-keys']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['api-keys']['post']>[0]
          options?: Parameters<(typeof client)['api-keys']['post']>[1]
        },
        TOnMutateResult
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

export function getApiKeysCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['api-keys']['current']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysCurrentQueryKey>
  >({
    queryKey: getApiKeysCurrentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-keys'].current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['current']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeysCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeysCurrent<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['api-keys']['current']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['current']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeysCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiKeysNameQueryKey(params: Parameters<(typeof client)['api-keys']>[0]) {
  return ['api-keys', '/api-keys/{name}', params] as const
}

export function getApiKeysNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysNameQueryKey>
  >({
    queryKey: getApiKeysNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-keys'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiKeysNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiKeysName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeysNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['api-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiKeysNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<(typeof client)['api-keys']>[0]) {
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
      const { data, error } = await client['api-keys'](params).delete(body, options)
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
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<(typeof client)['api-keys']>[0],
  params2: Parameters<ReturnType<(typeof client)['api-keys']>>[0],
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
      const { data, error } = await client['api-keys'](params)(params2).delete(body, options)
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
  params: Parameters<(typeof client)['api-keys']>[0],
  params2: Parameters<ReturnType<(typeof client)['api-keys']>>[0],
  options?: {
    mutation?: Omit<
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

export function getOrganizationsInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.invitations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsInvitationsQueryKey>
  >({
    queryKey: getOrganizationsInvitationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.invitations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationsInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.invitations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganizationsInvitationsCountQueryKey() {
  return ['organizations', '/organizations/invitations/count'] as const
}

export function getOrganizationsInvitationsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.invitations.count.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.organizations.invitations.count.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsInvitationsCountQueryKey>
  >({
    queryKey: getOrganizationsInvitationsCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.invitations.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsInvitationsCountQueryKey>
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
      ...getOrganizationsInvitationsCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsInvitationsCount<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.invitations.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsInvitationsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.invitations.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsInvitationsCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.organizations.invitations>[0]) {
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
        .invitations(params)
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
  params: Parameters<typeof client.organizations.invitations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.organizations.invitations>[0]) {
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
        .invitations(params)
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
  params: Parameters<typeof client.organizations.invitations>[0],
  options?: {
    mutation?: Omit<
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

export function getOrganizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsQueryKey>
  >({
    queryKey: getOrganizationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.organizations.post>[0]
          options?: Parameters<typeof client.organizations.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}', params] as const
}

export function getOrganizationsOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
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
      ...getOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.organizations>[0]) {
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
      const { data, error } = await client.organizations(params).delete(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/usage', params] as const
}

export function getOrganizationsOrganizationIdUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['usage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdUsageQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdUsageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdUsageQueryKey>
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
      ...getOrganizationsOrganizationIdUsageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdUsageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.organizations>[0]) {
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
      const { data, error } = await client.organizations(params).quota.patch(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['quota']>[0],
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
      const { data, error } = await client.organizations(params).quota(params2).patch(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['quota']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['quota']>['patch']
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
>(params: Parameters<typeof client.organizations>[0]) {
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
      const { data, error } = await client.organizations(params).leave.post(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.organizations>[0]) {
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
      const { data, error } = await client.organizations(params).suspend.post(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.organizations>[0]) {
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
      const { data, error } = await client.organizations(params).unsuspend.post(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0],
) {
  return [
    'organizations',
    '/organizations/otel-config/by-sandbox-auth-token/{authToken}',
    params,
  ] as const
}

export function getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryOptions<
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
  params: Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0],
  options?: Parameters<
    ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryKey>
  >({
    queryKey: getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations['otel-config']
        ['by-sandbox-auth-token'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryKey>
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
      ...getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOtelConfigBySandboxAuthTokenAuthToken<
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
  params: Parameters<(typeof client.organizations)['otel-config']['by-sandbox-auth-token']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryKey>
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
  return useSuspenseQuery(
    {
      ...getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdOtelConfigQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/otel-config', params] as const
}

export function getOrganizationsOrganizationIdOtelConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOtelConfigQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOtelConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['otel-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdOtelConfigQueryKey>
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
      ...getOrganizationsOrganizationIdOtelConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdOtelConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['otel-config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdOtelConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['otel-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdOtelConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.organizations>[0]) {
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
      const { data, error } = await client.organizations(params)['otel-config'].put(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['experimental-config']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['experimental-config']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['experimental-config']['put']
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
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/roles', params] as const
}

export function getOrganizationsOrganizationIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdRolesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdRolesQueryKey>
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
      ...getOrganizationsOrganizationIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.organizations>[0]) {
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
      const { data, error } = await client.organizations(params).roles.post(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['roles']>[0],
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
      const { data, error } = await client.organizations(params).roles(params2).put(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['roles']>['put']>>,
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['roles']>[0],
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
        .organizations(params)
        .roles(params2)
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['roles']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/users', params] as const
}

export function getOrganizationsOrganizationIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdUsersQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdUsersQueryKey>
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
      ...getOrganizationsOrganizationIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['users']>[0],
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
        .organizations(params)
        .users(params2)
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['users']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['users']>[0],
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
        .organizations(params)
        .users(params2)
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['users']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/invitations', params] as const
}

export function getOrganizationsOrganizationIdInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdInvitationsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdInvitationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInvitationsQueryKey>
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
      ...getOrganizationsOrganizationIdInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.organizations>[0]) {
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
      const { data, error } = await client.organizations(params).invitations.post(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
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
        .organizations(params)
        .invitations(params2)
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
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
        .organizations(params)
        .invitations(params2)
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['invitations']>[0],
  options?: {
    mutation?: Omit<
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

export function getRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegionsQueryKey>
  >({
    queryKey: getRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.regions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.regions.post>[0]
          options?: Parameters<typeof client.regions.post>[1]
        },
        TOnMutateResult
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

export function getRegionsIdQueryKey(params: Parameters<typeof client.regions>[0]) {
  return ['regions', '/regions/{id}', params] as const
}

export function getRegionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.regions>[0],
  options?: Parameters<ReturnType<typeof client.regions>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegionsIdQueryKey>
  >({
    queryKey: getRegionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .regions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRegionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRegionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.regions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRegionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRegionsIdMutationKey() {
  return ['regions', '/regions/{id}', 'DELETE'] as const
}

export function getDeleteRegionsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.regions>[0]) {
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
      const { data, error } = await client.regions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRegionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.regions>[0]) {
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
      const { data, error } = await client.regions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRegionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.regions>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.regions>[0]) {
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
        .regions(params)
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
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.regions>[0]) {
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
        .regions(params)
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
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.regions>[0]) {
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
        .regions(params)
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
  params: Parameters<typeof client.regions>[0],
  options?: {
    mutation?: Omit<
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

export function getUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersAccountProvidersQueryKey() {
  return ['users', '/users/account-providers'] as const
}

export function getUsersAccountProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.users)['account-providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersAccountProvidersQueryKey>
  >({
    queryKey: getUsersAccountProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users['account-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersAccountProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users)['account-providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersAccountProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersAccountProviders<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users)['account-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersAccountProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users)['account-providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersAccountProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.users)['linked-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.users)['linked-accounts']>>[0],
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
      const { data, error } = await client.users['linked-accounts'](params)(params2).delete(
        body,
        options,
      )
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
  params: Parameters<(typeof client.users)['linked-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.users)['linked-accounts']>>[0],
  options?: {
    mutation?: Omit<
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

export function getSharedRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-regions']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['shared-regions']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['shared-regions']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedRegionsQueryKey>
  >({
    queryKey: getSharedRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['shared-regions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['shared-regions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shared-regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSharedRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharedRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shared-regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['shared-regions']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['shared-regions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shared-regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSharedRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSandboxQueryKey(options?: Parameters<typeof client.sandbox.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox', keyArgs] as const
}

export function getSandboxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.get>>['error'], null>,
>(options?: Parameters<typeof client.sandbox.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxQueryKey>
  >({
    queryKey: getSandboxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sandbox.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSandbox<
  TData = Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sandbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSandboxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSandbox<
  TData = Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sandbox.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sandbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSandboxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sandbox.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sandbox.post>[0]
          options?: Parameters<typeof client.sandbox.post>[1]
        },
        TOnMutateResult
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

export function getSandboxPaginatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sandbox.paginated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.paginated.get>>['error'], null>,
>(options?: Parameters<typeof client.sandbox.paginated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sandbox.paginated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxPaginatedQueryKey>
  >({
    queryKey: getSandboxPaginatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sandbox.paginated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sandbox.paginated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxPaginatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sandbox.paginated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSandboxPaginatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSandboxPaginated<
  TData = Extract<
    Awaited<ReturnType<typeof client.sandbox.paginated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandbox.paginated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sandbox.paginated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxPaginatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sandbox.paginated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSandboxPaginatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSandboxForRunnerQueryKey(
  options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/for-runner', keyArgs] as const
}

export function getSandboxForRunnerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxForRunnerQueryKey>
  >({
    queryKey: getSandboxForRunnerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sandbox['for-runner'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxForRunnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSandboxForRunnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSandboxForRunner<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sandbox)['for-runner']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxForRunnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sandbox)['for-runner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSandboxForRunnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSandboxSandboxIdOrNameQueryKey(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxIdOrName}', params, keyArgs] as const
}

export function getSandboxSandboxIdOrNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdOrNameQueryKey>
  >({
    queryKey: getSandboxSandboxIdOrNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSandboxSandboxIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameQueryKey>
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
      ...getSandboxSandboxIdOrNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdOrNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSandboxSandboxIdOrName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandbox>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).recover.post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).start.post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).stop.post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).pause.post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).resize.post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).labels.put(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).state.put(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).backup.post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).snapshot.post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).fork.post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['forks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxIdOrName}/forks', params, keyArgs] as const
}

export function getSandboxSandboxIdOrNameForksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['forks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdOrNameForksQueryKey>
  >({
    queryKey: getSandboxSandboxIdOrNameForksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .forks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameForksQueryKey>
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
      ...getSandboxSandboxIdOrNameForksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdOrNameForks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['forks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameForksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['forks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdOrNameForksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxSandboxIdOrNameParentQueryKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/parent', params] as const
}

export function getSandboxSandboxIdOrNameParentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['parent']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdOrNameParentQueryKey>
  >({
    queryKey: getSandboxSandboxIdOrNameParentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .parent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameParentQueryKey>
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
      ...getSandboxSandboxIdOrNameParentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdOrNameParent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['parent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameParentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['parent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdOrNameParentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxSandboxIdOrNameAncestorsQueryKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/ancestors', params] as const
}

export function getSandboxSandboxIdOrNameAncestorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['ancestors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdOrNameAncestorsQueryKey>
  >({
    queryKey: getSandboxSandboxIdOrNameAncestorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .ancestors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameAncestorsQueryKey>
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
      ...getSandboxSandboxIdOrNameAncestorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdOrNameAncestors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['ancestors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameAncestorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['ancestors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdOrNameAncestorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['public']>[0],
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
      const { data, error } = await client.sandbox(params).public(params2).post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['public']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params)['last-activity'].post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['autostop']>[0],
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
      const { data, error } = await client.sandbox(params).autostop(params2).post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['autostop']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['autoarchive']>[0],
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
      const { data, error } = await client.sandbox(params).autoarchive(params2).post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['autoarchive']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sandbox>['autoarchive']>['post']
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['autodelete']>[0],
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
      const { data, error } = await client.sandbox(params).autodelete(params2).post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['autodelete']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sandbox>['autodelete']>['post']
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params)['network-settings'].post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params).archive.post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
) {
  return [
    'sandbox',
    '/sandbox/{sandboxIdOrName}/ports/{port}/preview-url',
    params,
    params2,
  ] as const
}

export function getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryOptions<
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryKey>
  >({
    queryKey: getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .ports(params2)
        ['preview-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryKey>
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
      ...getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdOrNamePortsPortPreviewUrl<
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sandbox>['ports']>['preview-url']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryKey>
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
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdOrNamePortsPortPreviewUrlQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryKey(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sandbox',
    '/sandbox/{sandboxIdOrName}/ports/{port}/signed-preview-url',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryOptions<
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryKey>
  >({
    queryKey: getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .ports(params2)
        ['signed-preview-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryKey>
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
      ...getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdOrNamePortsPortSignedPreviewUrl<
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryKey>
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
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
  >[0],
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
        .sandbox(params)
        .ports(params2)
        ['signed-preview-url'](params3)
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['ports']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['ports']>['signed-preview-url']
  >[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['build-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxIdOrName}/build-logs', params, keyArgs] as const
}

export function getSandboxSandboxIdOrNameBuildLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['build-logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdOrNameBuildLogsQueryKey>
  >({
    queryKey: getSandboxSandboxIdOrNameBuildLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        ['build-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameBuildLogsQueryKey>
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
      ...getSandboxSandboxIdOrNameBuildLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdOrNameBuildLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameBuildLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['build-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdOrNameBuildLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxSandboxIdOrNameBuildLogsUrlQueryKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxIdOrName}/build-logs-url', params] as const
}

export function getSandboxSandboxIdOrNameBuildLogsUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['build-logs-url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdOrNameBuildLogsUrlQueryKey>
  >({
    queryKey: getSandboxSandboxIdOrNameBuildLogsUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        ['build-logs-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameBuildLogsUrlQueryKey>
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
      ...getSandboxSandboxIdOrNameBuildLogsUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdOrNameBuildLogsUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['build-logs-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrNameBuildLogsUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['build-logs-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdOrNameBuildLogsUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params)['ssh-access'].post(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sandbox>[0]) {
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
      const { data, error } = await client.sandbox(params)['ssh-access'].delete(body, options)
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    mutation?: Omit<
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

export function getSandboxSshAccessValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.sandbox)['ssh-access']['validate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSshAccessValidateQueryKey>
  >({
    queryKey: getSandboxSshAccessValidateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sandbox['ssh-access'].validate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSshAccessValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sandbox)['ssh-access']['validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSandboxSshAccessValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSandboxSshAccessValidate<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.sandbox)['ssh-access']['validate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSshAccessValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.sandbox)['ssh-access']['validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSandboxSshAccessValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSandboxSandboxIdToolboxProxyUrlQueryKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxId}/toolbox-proxy-url', params] as const
}

export function getSandboxSandboxIdToolboxProxyUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdToolboxProxyUrlQueryKey>
  >({
    queryKey: getSandboxSandboxIdToolboxProxyUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        ['toolbox-proxy-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdToolboxProxyUrlQueryKey>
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
      ...getSandboxSandboxIdToolboxProxyUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdToolboxProxyUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdToolboxProxyUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['toolbox-proxy-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdToolboxProxyUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxSandboxIdOrganizationQueryKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxId}/organization', params] as const
}

export function getSandboxSandboxIdOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['organization']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdOrganizationQueryKey>
  >({
    queryKey: getSandboxSandboxIdOrganizationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .organization.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrganizationQueryKey>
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
      ...getSandboxSandboxIdOrganizationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['organization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdOrganizationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxSandboxIdRegionQuotaQueryKey(
  params: Parameters<typeof client.sandbox>[0],
) {
  return ['sandbox', '/sandbox/{sandboxId}/region-quota', params] as const
}

export function getSandboxSandboxIdRegionQuotaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: Parameters<ReturnType<typeof client.sandbox>['region-quota']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdRegionQuotaQueryKey>
  >({
    queryKey: getSandboxSandboxIdRegionQuotaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        ['region-quota'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdRegionQuotaQueryKey>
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
      ...getSandboxSandboxIdRegionQuotaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdRegionQuota<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['region-quota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdRegionQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandbox>['region-quota']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdRegionQuotaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRunnersQueryKey(options?: Parameters<typeof client.runners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['runners', '/runners', keyArgs] as const
}

export function getRunnersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runners.get>>['error'], null>,
>(options?: Parameters<typeof client.runners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRunnersQueryKey>
  >({
    queryKey: getRunnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.runners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRunners<
  TData = Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRunners<
  TData = Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.runners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.runners.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.runners.post>[0]
          options?: Parameters<typeof client.runners.post>[1]
        },
        TOnMutateResult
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

export function getRunnersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runners.me.get>>['error'], null>,
>(options?: Parameters<typeof client.runners.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRunnersMeQueryKey>
  >({
    queryKey: getRunnersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.runners.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRunnersMe<
  TData = Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runners.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runners.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRunnersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRunnersMe<
  TData = Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runners.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.runners.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runners.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRunnersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRunnersBySandboxSandboxIdQueryKey(
  params: Parameters<(typeof client.runners)['by-sandbox']>[0],
) {
  return ['runners', '/runners/by-sandbox/{sandboxId}', params] as const
}

export function getRunnersBySandboxSandboxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.runners)['by-sandbox']>[0],
  options?: Parameters<ReturnType<(typeof client.runners)['by-sandbox']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRunnersBySandboxSandboxIdQueryKey>
  >({
    queryKey: getRunnersBySandboxSandboxIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.runners['by-sandbox'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.runners)['by-sandbox']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersBySandboxSandboxIdQueryKey>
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
      ...getRunnersBySandboxSandboxIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRunnersBySandboxSandboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.runners)['by-sandbox']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.runners)['by-sandbox']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersBySandboxSandboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.runners)['by-sandbox']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRunnersBySandboxSandboxIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getRunnersBySnapshotRefQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.runners)['by-snapshot-ref']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRunnersBySnapshotRefQueryKey>
  >({
    queryKey: getRunnersBySnapshotRefQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.runners['by-snapshot-ref'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersBySnapshotRefQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.runners)['by-snapshot-ref']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRunnersBySnapshotRefQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRunnersBySnapshotRef<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.runners)['by-snapshot-ref']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersBySnapshotRefQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.runners)['by-snapshot-ref']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRunnersBySnapshotRefQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRunnersIdQueryKey(params: Parameters<typeof client.runners>[0]) {
  return ['runners', '/runners/{id}', params] as const
}

export function getRunnersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.runners>[0],
  options?: Parameters<ReturnType<typeof client.runners>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRunnersIdQueryKey>
  >({
    queryKey: getRunnersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .runners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRunnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRunnersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRunnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRunnersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRunnersIdMutationKey() {
  return ['runners', '/runners/{id}', 'DELETE'] as const
}

export function getDeleteRunnersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.runners>[0]) {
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
      const { data, error } = await client.runners(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRunnersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runners>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    mutation?: Omit<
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

export function getRunnersIdFullQueryKey(params: Parameters<typeof client.runners>[0]) {
  return ['runners', '/runners/{id}/full', params] as const
}

export function getRunnersIdFullQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.runners>[0],
  options?: Parameters<ReturnType<typeof client.runners>['full']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRunnersIdFullQueryKey>
  >({
    queryKey: getRunnersIdFullQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .runners(params)
        .full.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.runners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersIdFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runners>['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRunnersIdFullQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRunnersIdFull<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.runners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runners>['full']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunnersIdFullQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runners>['full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRunnersIdFullQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.runners>[0]) {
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
      const { data, error } = await client.runners(params).scheduling.patch(body, options)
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
  params: Parameters<typeof client.runners>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.runners>[0]) {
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
      const { data, error } = await client.runners(params).draining.patch(body, options)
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
  params: Parameters<typeof client.runners>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/project-dir', params] as const
}

export function getToolboxSandboxIdToolboxProjectDirQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxProjectDirQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxProjectDirQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox['project-dir'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxProjectDirQueryKey>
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
      ...getToolboxSandboxIdToolboxProjectDirQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxProjectDir<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxProjectDirQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['project-dir']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxProjectDirQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxUserHomeDirQueryKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/user-home-dir', params] as const
}

export function getToolboxSandboxIdToolboxUserHomeDirQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxUserHomeDirQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxUserHomeDirQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox['user-home-dir'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxUserHomeDirQueryKey>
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
      ...getToolboxSandboxIdToolboxUserHomeDirQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxUserHomeDir<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxUserHomeDirQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['user-home-dir']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxUserHomeDirQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxWorkDirQueryKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/work-dir', params] as const
}

export function getToolboxSandboxIdToolboxWorkDirQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxWorkDirQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxWorkDirQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox['work-dir'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxWorkDirQueryKey>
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
      ...getToolboxSandboxIdToolboxWorkDirQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxWorkDir<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxWorkDirQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['work-dir']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxWorkDirQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxFilesQueryKey(
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxFilesQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesQueryKey>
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
      ...getToolboxSandboxIdToolboxFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.files.delete(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/download', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxFilesDownloadQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxFilesDownloadQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxFilesDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.files.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesDownloadQueryKey>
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
      ...getToolboxSandboxIdToolboxFilesDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxFilesDownload<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxFilesDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/find', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxFilesFindQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxFilesFindQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxFilesFindQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.files.find.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesFindQueryKey>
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
      ...getToolboxSandboxIdToolboxFilesFindQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxFilesFind<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesFindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['find']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxFilesFindQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.files.folder.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/info', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxFilesInfoQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxFilesInfoQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxFilesInfoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.files.info.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesInfoQueryKey>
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
      ...getToolboxSandboxIdToolboxFilesInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxFilesInfo<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxFilesInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.files.move.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.files.replace.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/files/search', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxFilesSearchQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxFilesSearchQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxFilesSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.files.search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesSearchQueryKey>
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
      ...getToolboxSandboxIdToolboxFilesSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxFilesSearch<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxFilesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['files']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxFilesSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.files.upload.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.git.add.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/branches', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxGitBranchesQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxGitBranchesQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxGitBranchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.git.branches.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxGitBranchesQueryKey>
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
      ...getToolboxSandboxIdToolboxGitBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxGitBranches<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxGitBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxGitBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.git.branches.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.git.clone.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.toolbox>['toolbox']['git']['clone']['post']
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.git.commit.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.toolbox>['toolbox']['git']['commit']['post']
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/history', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxGitHistoryQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxGitHistoryQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxGitHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.git.history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxGitHistoryQueryKey>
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
      ...getToolboxSandboxIdToolboxGitHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxGitHistory<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxGitHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxGitHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.git.pull.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['pull']['post']>>,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.git.push.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['push']['post']>>,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.git.checkout.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/git/status', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxGitStatusQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxGitStatusQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxGitStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.git.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxGitStatusQueryKey>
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
      ...getToolboxSandboxIdToolboxGitStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxGitStatus<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxGitStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.toolbox>['toolbox']['git']['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxGitStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/session', params] as const
}

export function getToolboxSandboxIdToolboxProcessSessionQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxProcessSessionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.process.session.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionQueryKey>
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
      ...getToolboxSandboxIdToolboxProcessSessionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxProcessSession<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxProcessSessionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}',
    params,
    params2,
  ] as const
}

export function getToolboxSandboxIdToolboxProcessSessionSessionIdQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionSessionIdQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxProcessSessionSessionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.process.session(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionSessionIdQueryKey>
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
      ...getToolboxSandboxIdToolboxProcessSessionSessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxProcessSessionSessionId<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionSessionIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxProcessSessionSessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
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
        .toolbox(params)
        .toolbox.process.session(params2)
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['delete']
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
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
        .toolbox(params)
        .toolbox.process.session(params2)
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/command/{commandId}',
    params,
    params2,
    params3,
  ] as const
}

export function getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.process.session(params2)
        .command(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryKey>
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
      ...getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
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
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
    >['logs']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.process.session(params2)
        .command(params3)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryKey
        >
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
      ...getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['session']>['command']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxProcessPtyQueryKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/process/pty', params] as const
}

export function getToolboxSandboxIdToolboxProcessPtyQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxProcessPtyQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxProcessPtyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.process.pty.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxProcessPtyQueryKey>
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
      ...getToolboxSandboxIdToolboxProcessPtyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxProcessPty<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxProcessPtyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxProcessPtyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.process.pty.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}',
    params,
    params2,
  ] as const
}

export function getToolboxSandboxIdToolboxProcessPtySessionIdQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getToolboxSandboxIdToolboxProcessPtySessionIdQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxProcessPtySessionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.process.pty(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxProcessPtySessionIdQueryKey>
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
      ...getToolboxSandboxIdToolboxProcessPtySessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxProcessPtySessionId<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxProcessPtySessionIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxProcessPtySessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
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
        .toolbox(params)
        .toolbox.process.pty(params2)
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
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
        .toolbox(params)
        .toolbox.process.pty(params2)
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['process']['pty']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/document-symbols', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxLspDocumentSymbolsQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['document-symbols']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxLspDocumentSymbolsQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxLspDocumentSymbolsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.lsp['document-symbols'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxLspDocumentSymbolsQueryKey>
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
      ...getToolboxSandboxIdToolboxLspDocumentSymbolsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxLspDocumentSymbols<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxLspDocumentSymbolsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxLspDocumentSymbolsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.lsp.start.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.toolbox>['toolbox']['lsp']['start']['post']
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
      const { data, error } = await client.toolbox(params).toolbox.lsp.stop.post(body, options)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['stop']['post']>>,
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/lsp/workspace-symbols', params, keyArgs] as const
}

export function getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['lsp']['workspace-symbols']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.lsp['workspace-symbols'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryKey>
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
      ...getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxLspWorkspaceSymbols<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxLspWorkspaceSymbolsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/status', params] as const
}

export function getToolboxSandboxIdToolboxComputeruseStatusQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseStatusQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseStatusQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseStatus<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseStatusQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/status',
    params,
    params2,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
    >['status']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.process(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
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
        .toolbox(params)
        .toolbox.computeruse.process(params2)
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/logs',
    params,
    params2,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
    >['logs']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.process(params2)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryKey(
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
) {
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/errors',
    params,
    params2,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']
    >['errors']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.process(params2)
        .errors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors<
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
  params: Parameters<typeof client.toolbox>[0],
  params2: Parameters<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['process']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseMousePositionQueryKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/mouse/position', params] as const
}

export function getToolboxSandboxIdToolboxComputeruseMousePositionQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['mouse']['position']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseMousePositionQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseMousePositionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.mouse.position.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseMousePositionQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseMousePositionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseMousePosition<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseMousePositionQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseMousePositionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.toolbox>['toolbox']['computeruse']['keyboard']['type']['post']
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.toolbox>[0]) {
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
        .toolbox(params)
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot',
    params,
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseScreenshotQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.screenshot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseScreenshotQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseScreenshot<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseScreenshotQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryKey(
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/region',
    params,
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['region']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.screenshot.region.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseScreenshotRegion<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseScreenshotRegionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryKey(
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['compressed']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolbox',
    '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/compressed',
    params,
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['screenshot']['compressed']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.screenshot.compressed.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseScreenshotCompressed<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseScreenshotCompressedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryKey(
  params: Parameters<typeof client.toolbox>[0],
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
    params,
    keyArgs,
  ] as const
}

export function getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options: Parameters<
    ReturnType<
      typeof client.toolbox
    >['toolbox']['computeruse']['screenshot']['region']['compressed']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.screenshot.region.compressed.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed<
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
  params: Parameters<typeof client.toolbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/display/info', params] as const
}

export function getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.display.info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseDisplayInfo<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['info']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseDisplayInfoQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryKey(
  params: Parameters<typeof client.toolbox>[0],
) {
  return ['toolbox', '/toolbox/{sandboxId}/toolbox/computeruse/display/windows', params] as const
}

export function getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryOptions<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: Parameters<
    ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.toolbox>['toolbox']['computeruse']['display']['windows']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryKey>
  >({
    queryKey: getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .toolbox(params)
        .toolbox.computeruse.display.windows.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryKey>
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
      ...getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolboxSandboxIdToolboxComputeruseDisplayWindows<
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
  params: Parameters<typeof client.toolbox>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getToolboxSandboxIdToolboxComputeruseDisplayWindowsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSnapshotsQueryKey(options?: Parameters<typeof client.snapshots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots', keyArgs] as const
}

export function getSnapshotsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.get>>['error'], null>,
>(options?: Parameters<typeof client.snapshots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotsQueryKey>
  >({
    queryKey: getSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.snapshots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSnapshots<
  TData = Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.snapshots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSnapshotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSnapshots<
  TData = Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.snapshots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSnapshotsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.snapshots.post>[0]
          options?: Parameters<typeof client.snapshots.post>[1]
        },
        TOnMutateResult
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

export function getSnapshotsIdQueryKey(params: Parameters<typeof client.snapshots>[0]) {
  return ['snapshots', '/snapshots/{id}', params] as const
}

export function getSnapshotsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.snapshots>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotsIdQueryKey>
  >({
    queryKey: getSnapshotsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snapshots(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSnapshotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnapshotsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSnapshotsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSnapshotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.snapshots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnapshotsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSnapshotsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.snapshots>[0]) {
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
      const { data, error } = await client.snapshots(params).delete(body, options)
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
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.snapshots>['build-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots/{id}/build-logs', params, keyArgs] as const
}

export function getSnapshotsIdBuildLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.snapshots>['build-logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotsIdBuildLogsQueryKey>
  >({
    queryKey: getSnapshotsIdBuildLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snapshots(params)
        ['build-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnapshotsIdBuildLogsQueryKey>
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
      ...getSnapshotsIdBuildLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSnapshotsIdBuildLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnapshotsIdBuildLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshots>['build-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSnapshotsIdBuildLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSnapshotsIdBuildLogsUrlQueryKey(params: Parameters<typeof client.snapshots>[0]) {
  return ['snapshots', '/snapshots/{id}/build-logs-url', params] as const
}

export function getSnapshotsIdBuildLogsUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.snapshots>['build-logs-url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotsIdBuildLogsUrlQueryKey>
  >({
    queryKey: getSnapshotsIdBuildLogsUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snapshots(params)
        ['build-logs-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnapshotsIdBuildLogsUrlQueryKey>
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
      ...getSnapshotsIdBuildLogsUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSnapshotsIdBuildLogsUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.snapshots>['build-logs-url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSnapshotsIdBuildLogsUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshots>['build-logs-url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSnapshotsIdBuildLogsUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.snapshots>[0]) {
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
      const { data, error } = await client.snapshots(params).activate.post(body, options)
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
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.snapshots>[0]) {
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
      const { data, error } = await client.snapshots(params).deactivate.post(body, options)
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
  params: Parameters<typeof client.snapshots>[0],
  options?: {
    mutation?: Omit<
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

export function getPreviewSandboxIdPublicQueryKey(params: Parameters<typeof client.preview>[0]) {
  return ['preview', '/preview/{sandboxId}/public', params] as const
}

export function getPreviewSandboxIdPublicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: Parameters<ReturnType<typeof client.preview>['public']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewSandboxIdPublicQueryKey>
  >({
    queryKey: getPreviewSandboxIdPublicQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preview(params)
        .public.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.preview>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreviewSandboxIdPublicQueryKey>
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
      ...getPreviewSandboxIdPublicQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreviewSandboxIdPublic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preview>['public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreviewSandboxIdPublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preview>['public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreviewSandboxIdPublicQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPreviewSandboxIdValidateAuthTokenQueryKey(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['validate']>[0],
) {
  return ['preview', '/preview/{sandboxId}/validate/{authToken}', params, params2] as const
}

export function getPreviewSandboxIdValidateAuthTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['validate']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewSandboxIdValidateAuthTokenQueryKey>
  >({
    queryKey: getPreviewSandboxIdValidateAuthTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preview(params)
        .validate(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['validate']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreviewSandboxIdValidateAuthTokenQueryKey>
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
      ...getPreviewSandboxIdValidateAuthTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreviewSandboxIdValidateAuthToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['validate']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreviewSandboxIdValidateAuthTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preview>['validate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreviewSandboxIdValidateAuthTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPreviewSandboxIdAccessQueryKey(params: Parameters<typeof client.preview>[0]) {
  return ['preview', '/preview/{sandboxId}/access', params] as const
}

export function getPreviewSandboxIdAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: Parameters<ReturnType<typeof client.preview>['access']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewSandboxIdAccessQueryKey>
  >({
    queryKey: getPreviewSandboxIdAccessQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preview(params)
        .access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.preview>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreviewSandboxIdAccessQueryKey>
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
      ...getPreviewSandboxIdAccessQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreviewSandboxIdAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.preview>['access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreviewSandboxIdAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preview>['access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreviewSandboxIdAccessQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPreviewSignedPreviewTokenPortSandboxIdQueryKey(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>>[0],
) {
  return ['preview', '/preview/{signedPreviewToken}/{port}/sandbox-id', params, params2] as const
}

export function getPreviewSignedPreviewTokenPortSandboxIdQueryOptions<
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
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewSignedPreviewTokenPortSandboxIdQueryKey>
  >({
    queryKey: getPreviewSignedPreviewTokenPortSandboxIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preview(params)(params2)
        ['sandbox-id'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreviewSignedPreviewTokenPortSandboxIdQueryKey>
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
      ...getPreviewSignedPreviewTokenPortSandboxIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePreviewSignedPreviewTokenPortSandboxId<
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
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPreviewSignedPreviewTokenPortSandboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.preview>>['sandbox-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPreviewSignedPreviewTokenPortSandboxIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVolumesQueryKey(options?: Parameters<typeof client.volumes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['volumes', '/volumes', keyArgs] as const
}

export function getVolumesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(options?: Parameters<typeof client.volumes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesQueryKey>
  >({
    queryKey: getVolumesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.volumes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVolumes<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVolumesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVolumes<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVolumesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.volumes.post>[0]
          options?: Parameters<typeof client.volumes.post>[1]
        },
        TOnMutateResult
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

export function getVolumesVolumeIdQueryKey(params: Parameters<typeof client.volumes>[0]) {
  return ['volumes', '/volumes/{volumeId}', params] as const
}

export function getVolumesVolumeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volumes>[0],
  options?: Parameters<ReturnType<typeof client.volumes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesVolumeIdQueryKey>
  >({
    queryKey: getVolumesVolumeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .volumes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVolumesVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volumes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesVolumeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.volumes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVolumesVolumeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVolumesVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volumes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesVolumeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.volumes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVolumesVolumeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteVolumesVolumeIdMutationKey() {
  return ['volumes', '/volumes/{volumeId}', 'DELETE'] as const
}

export function getDeleteVolumesVolumeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.volumes>[0]) {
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
      const { data, error } = await client.volumes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVolumesVolumeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.volumes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<(typeof client.volumes)['by-name']>[0],
) {
  return ['volumes', '/volumes/by-name/{name}', params] as const
}

export function getVolumesByNameNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.volumes)['by-name']>[0],
  options?: Parameters<ReturnType<(typeof client.volumes)['by-name']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesByNameNameQueryKey>
  >({
    queryKey: getVolumesByNameNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.volumes['by-name'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.volumes)['by-name']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.volumes)['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVolumesByNameNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVolumesByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.volumes)['by-name']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.volumes)['by-name']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.volumes)['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVolumesByNameNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobsQueryKey(options?: Parameters<typeof client.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs', keyArgs] as const
}

export function getJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsQueryKey>
  >({
    queryKey: getJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobsPollQueryKey(options?: Parameters<typeof client.jobs.poll.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs/poll', keyArgs] as const
}

export function getJobsPollQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.poll.get>>['error'], null>,
>(options?: Parameters<typeof client.jobs.poll.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsPollQueryKey>
  >({
    queryKey: getJobsPollQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs.poll.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJobsPoll<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.poll.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsPollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.poll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsPollQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsPoll<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.poll.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.poll.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsPollQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.poll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsPollQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobsJobIdQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}', params] as const
}

export function getJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobIdQueryKey>
  >({
    queryKey: getJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.jobs>[0]) {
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
      const { data, error } = await client.jobs(params).status.post(body, options)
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
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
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

export function getDockerRegistryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['docker-registry']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['docker-registry']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDockerRegistryQueryKey>
  >({
    queryKey: getDockerRegistryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['docker-registry'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDockerRegistryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['docker-registry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDockerRegistryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDockerRegistry<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['docker-registry']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['docker-registry']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDockerRegistryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['docker-registry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDockerRegistryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getDockerRegistryRegistryPushAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['docker-registry']['registry-push-access']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDockerRegistryRegistryPushAccessQueryKey>
  >({
    queryKey: getDockerRegistryRegistryPushAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['docker-registry']['registry-push-access'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDockerRegistryRegistryPushAccessQueryKey>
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
      ...getDockerRegistryRegistryPushAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDockerRegistryRegistryPushAccess<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['docker-registry']['registry-push-access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDockerRegistryRegistryPushAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['docker-registry']['registry-push-access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDockerRegistryRegistryPushAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDockerRegistryIdQueryKey(
  params: Parameters<(typeof client)['docker-registry']>[0],
) {
  return ['docker-registry', '/docker-registry/{id}', params] as const
}

export function getDockerRegistryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['docker-registry']>[0],
  options?: Parameters<ReturnType<(typeof client)['docker-registry']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDockerRegistryIdQueryKey>
  >({
    queryKey: getDockerRegistryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['docker-registry'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['docker-registry']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDockerRegistryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['docker-registry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDockerRegistryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDockerRegistryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['docker-registry']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['docker-registry']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDockerRegistryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['docker-registry']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDockerRegistryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<(typeof client)['docker-registry']>[0]) {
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
      const { data, error } = await client['docker-registry'](params).delete(body, options)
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
  params: Parameters<(typeof client)['docker-registry']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<(typeof client)['docker-registry']>[0]) {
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
      const { data, error } = await client['docker-registry'](params).patch(body, options)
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
  params: Parameters<(typeof client)['docker-registry']>[0],
  options?: {
    mutation?: Omit<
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

export function getAdminRunnersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.runners.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.runners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRunnersQueryKey>
  >({
    queryKey: getAdminRunnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.runners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminRunners<
  TData = Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.runners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminRunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminRunners<
  TData = Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.runners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.runners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRunnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.runners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminRunnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.runners.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.runners.post>[0]
          options?: Parameters<typeof client.admin.runners.post>[1]
        },
        TOnMutateResult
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

export function getAdminRunnersIdQueryKey(params: Parameters<typeof client.admin.runners>[0]) {
  return ['admin', '/admin/runners/{id}', params] as const
}

export function getAdminRunnersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.runners>[0],
  options?: Parameters<ReturnType<typeof client.admin.runners>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRunnersIdQueryKey>
  >({
    queryKey: getAdminRunnersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .runners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.admin.runners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRunnersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.runners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminRunnersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminRunnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.runners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.runners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRunnersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.runners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminRunnersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.admin.runners>[0]) {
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
      const { data, error } = await client.admin.runners(params).delete(body, options)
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
  params: Parameters<typeof client.admin.runners>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.admin.runners>[0]) {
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
      const { data, error } = await client.admin.runners(params).scheduling.patch(body, options)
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
  params: Parameters<typeof client.admin.runners>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.admin.sandbox>[0]) {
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
      const { data, error } = await client.admin.sandbox(params).recover.post(body, options)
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
  params: Parameters<typeof client.admin.sandbox>[0],
  options?: {
    mutation?: Omit<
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

export function getAdminUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersQueryKey>
  >({
    queryKey: getAdminUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.users.post>[0]
          options?: Parameters<typeof client.admin.users.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.admin.users>[0]) {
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
        .users(params)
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
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.admin.users>['regenerate-key-pair']['post']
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

export function getAdminUsersIdQueryKey(params: Parameters<typeof client.admin.users>[0]) {
  return ['admin', '/admin/users/{id}', params] as const
}

export function getAdminUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersIdQueryKey>
  >({
    queryKey: getAdminUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.admin.webhooks.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0],
) {
  return [
    'admin',
    '/admin/webhooks/organizations/{organizationId}/messages/{messageId}/attempts',
    params,
    params2,
  ] as const
}

export function getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryOptions<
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
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.admin.webhooks.organizations>['messages']
    >['attempts']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryKey>
  >({
    queryKey: getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.webhooks
        .organizations(params)
        .messages(params2)
        .attempts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryKey
        >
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
      ...getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts<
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
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.webhooks.organizations>['messages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminWebhooksStatusQueryKey() {
  return ['admin', '/admin/webhooks/status'] as const
}

export function getAdminWebhooksStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.webhooks.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.status.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.webhooks.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminWebhooksStatusQueryKey>
  >({
    queryKey: getAdminWebhooksStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.webhooks.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.webhooks.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminWebhooksStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.webhooks.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminWebhooksStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminWebhooksStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.webhooks.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.webhooks.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminWebhooksStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.webhooks.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminWebhooksStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.admin.webhooks.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.admin.webhooks.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<(typeof client.admin)['docker-registry']>[0]) {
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
      const { data, error } = await client.admin['docker-registry'](params)['set-default'].post(
        body,
        options,
      )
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
  params: Parameters<(typeof client.admin)['docker-registry']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getAdminSnapshotsCanCleanupImageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.admin.snapshots)['can-cleanup-image']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSnapshotsCanCleanupImageQueryKey>
  >({
    queryKey: getAdminSnapshotsCanCleanupImageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.snapshots['can-cleanup-image'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSnapshotsCanCleanupImageQueryKey>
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
      ...getAdminSnapshotsCanCleanupImageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminSnapshotsCanCleanupImage<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin.snapshots)['can-cleanup-image']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminSnapshotsCanCleanupImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.admin.snapshots)['can-cleanup-image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdminSnapshotsCanCleanupImageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.admin.snapshots>[0]) {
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
      const { data, error } = await client.admin.snapshots(params).general.patch(body, options)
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
  params: Parameters<typeof client.admin.snapshots>[0],
  options?: {
    mutation?: Omit<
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

export function getAdminAuditQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.audit.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.audit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminAuditQueryKey>
  >({
    queryKey: getAdminAuditQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.audit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminAudit<
  TData = Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.audit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.audit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminAuditQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminAudit<
  TData = Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.audit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.audit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminAuditQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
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
        .organizations(params)
        .quota(params2)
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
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
        .organizations(params)
        .quota(params2)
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
) {
  return [
    'admin',
    '/admin/organizations/{organizationId}/quota/{regionId}/{sandboxClass}',
    params,
    params2,
    params3,
  ] as const
}

export function getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryOptions<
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryKey>
  >({
    queryKey: getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .organizations(params)
        .quota(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryKey>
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
      ...getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass<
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryKey>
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
  return useSuspenseQuery(
    {
      ...getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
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
        .organizations(params)
        .quota(params2)(params3)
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
  params: Parameters<typeof client.admin.organizations>[0],
  params2: Parameters<ReturnType<typeof client.admin.organizations>['quota']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.admin.organizations>['quota']>>['delete']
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
>(params: Parameters<typeof client.webhooks.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.webhooks.organizations>[0],
) {
  return [
    'webhooks',
    '/webhooks/organizations/{organizationId}/initialization-status',
    params,
  ] as const
}

export function getWebhooksOrganizationsOrganizationIdInitializationStatusQueryOptions<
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
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.webhooks.organizations>['initialization-status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksOrganizationsOrganizationIdInitializationStatusQueryKey>
  >({
    queryKey: getWebhooksOrganizationsOrganizationIdInitializationStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks
        .organizations(params)
        ['initialization-status'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getWebhooksOrganizationsOrganizationIdInitializationStatusQueryKey>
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
      ...getWebhooksOrganizationsOrganizationIdInitializationStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksOrganizationsOrganizationIdInitializationStatus<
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
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getWebhooksOrganizationsOrganizationIdInitializationStatusQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWebhooksOrganizationsOrganizationIdInitializationStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.webhooks.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.webhooks.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.webhooks.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.audit.organizations>[0],
  options?: Parameters<ReturnType<typeof client.audit.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/organizations/{organizationId}', params, keyArgs] as const
}

export function getAuditOrganizationsOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.organizations>[0],
  options?: Parameters<ReturnType<typeof client.audit.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditOrganizationsOrganizationIdQueryKey>
  >({
    queryKey: getAuditOrganizationsOrganizationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.audit.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditOrganizationsOrganizationIdQueryKey>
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
      ...getAuditOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditOrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuditOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getObjectStoragePushAccessQueryKey() {
  return ['object-storage', '/object-storage/push-access'] as const
}

export function getObjectStoragePushAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['object-storage']['push-access']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectStoragePushAccessQueryKey>
  >({
    queryKey: getObjectStoragePushAccessQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['object-storage']['push-access'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectStoragePushAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['object-storage']['push-access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getObjectStoragePushAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseObjectStoragePushAccess<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['object-storage']['push-access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectStoragePushAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['object-storage']['push-access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getObjectStoragePushAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getHealthReadyQueryKey() {
  return ['health', '/health/ready'] as const
}

export function getHealthReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.health.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthReadyQueryKey>
  >({
    queryKey: getHealthReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSandboxSandboxIdTelemetryLogsQueryKey(
  params: Parameters<typeof client.sandbox>[0],
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/logs', params, keyArgs] as const
}

export function getSandboxSandboxIdTelemetryLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdTelemetryLogsQueryKey>
  >({
    queryKey: getSandboxSandboxIdTelemetryLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .telemetry.logs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdTelemetryLogsQueryKey>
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
      ...getSandboxSandboxIdTelemetryLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdTelemetryLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdTelemetryLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdTelemetryLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxSandboxIdTelemetryTracesQueryKey(
  params: Parameters<typeof client.sandbox>[0],
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/traces', params, keyArgs] as const
}

export function getSandboxSandboxIdTelemetryTracesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdTelemetryTracesQueryKey>
  >({
    queryKey: getSandboxSandboxIdTelemetryTracesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .telemetry.traces.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdTelemetryTracesQueryKey>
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
      ...getSandboxSandboxIdTelemetryTracesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdTelemetryTraces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdTelemetryTracesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdTelemetryTracesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxSandboxIdTelemetryTracesTraceIdQueryKey(
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0],
) {
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/traces/{traceId}', params, params2] as const
}

export function getSandboxSandboxIdTelemetryTracesTraceIdQueryOptions<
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdTelemetryTracesTraceIdQueryKey>
  >({
    queryKey: getSandboxSandboxIdTelemetryTracesTraceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .telemetry.traces(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdTelemetryTracesTraceIdQueryKey>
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
      ...getSandboxSandboxIdTelemetryTracesTraceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdTelemetryTracesTraceId<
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
  params: Parameters<typeof client.sandbox>[0],
  params2: Parameters<ReturnType<typeof client.sandbox>['telemetry']['traces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['traces']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdTelemetryTracesTraceIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdTelemetryTracesTraceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSandboxSandboxIdTelemetryMetricsQueryKey(
  params: Parameters<typeof client.sandbox>[0],
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandbox', '/sandbox/{sandboxId}/telemetry/metrics', params, keyArgs] as const
}

export function getSandboxSandboxIdTelemetryMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxSandboxIdTelemetryMetricsQueryKey>
  >({
    queryKey: getSandboxSandboxIdTelemetryMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandbox(params)
        .telemetry.metrics.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sandbox>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdTelemetryMetricsQueryKey>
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
      ...getSandboxSandboxIdTelemetryMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSandboxSandboxIdTelemetryMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandbox>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSandboxSandboxIdTelemetryMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sandbox>['telemetry']['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSandboxSandboxIdTelemetryMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
