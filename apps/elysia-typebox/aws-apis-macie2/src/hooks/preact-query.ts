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

export function getAdminAdminAccountIdKey() {
  return ['admin#adminAccountId'] as const
}

export function getAdministratorKey() {
  return ['administrator'] as const
}

export function getAllowListsKey() {
  return ['allow-lists'] as const
}

export function getAutomatedDiscoveryKey() {
  return ['automated-discovery'] as const
}

export function getClassificationExportConfigurationKey() {
  return ['classification-export-configuration'] as const
}

export function getClassificationScopesKey() {
  return ['classification-scopes'] as const
}

export function getCustomDataIdentifiersKey() {
  return ['custom-data-identifiers'] as const
}

export function getDatasourcesKey() {
  return ['datasources'] as const
}

export function getFindingsKey() {
  return ['findings'] as const
}

export function getFindingsPublicationConfigurationKey() {
  return ['findings-publication-configuration'] as const
}

export function getFindingsfiltersKey() {
  return ['findingsfilters'] as const
}

export function getInvitationsKey() {
  return ['invitations'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getMacieKey() {
  return ['macie'] as const
}

export function getManagedDataIdentifiersKey() {
  return ['managed-data-identifiers'] as const
}

export function getMasterKey() {
  return ['master'] as const
}

export function getMembersKey() {
  return ['members'] as const
}

export function getResourceProfilesKey() {
  return ['resource-profiles'] as const
}

export function getResourceProfilesResourceArnKey() {
  return ['resource-profiles#resourceArn'] as const
}

export function getRevealConfigurationKey() {
  return ['reveal-configuration'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getUsageKey() {
  return ['usage'] as const
}

export function getPostInvitationsAcceptMutationKey() {
  return ['invitations', '/invitations/accept', 'POST'] as const
}

export function getPostInvitationsAcceptMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.accept.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.accept.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitations.accept.post>[0]
      options?: Parameters<typeof client.invitations.accept.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations.accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationsAccept<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.accept.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invitations.accept.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invitations.accept.post>[0]
          options?: Parameters<typeof client.invitations.accept.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationsAcceptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCustomDataIdentifiersGetMutationKey() {
  return ['custom-data-identifiers', '/custom-data-identifiers/get', 'POST'] as const
}

export function getPostCustomDataIdentifiersGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['custom-data-identifiers']['get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['custom-data-identifiers']['get']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['custom-data-identifiers']['get']['post']>[0]
      options?: Parameters<(typeof client)['custom-data-identifiers']['get']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomDataIdentifiersGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-data-identifiers'].get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomDataIdentifiersGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['custom-data-identifiers']['get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['custom-data-identifiers']['get']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['custom-data-identifiers']['get']['post']>[0]
          options?: Parameters<(typeof client)['custom-data-identifiers']['get']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomDataIdentifiersGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAllowListsQueryKey(
  options?: Parameters<(typeof client)['allow-lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allow-lists', '/allow-lists', keyArgs] as const
}

export function getAllowListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['allow-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['allow-lists']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['allow-lists']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['allow-lists']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAllowListsQueryKey>
  >({
    queryKey: getAllowListsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['allow-lists'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAllowLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['allow-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['allow-lists']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['allow-lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllowListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['allow-lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAllowListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAllowLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['allow-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['allow-lists']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['allow-lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllowListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['allow-lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAllowListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAllowListsMutationKey() {
  return ['allow-lists', '/allow-lists', 'POST'] as const
}

export function getPostAllowListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['allow-lists']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['allow-lists']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['allow-lists']['post']>[0]
      options?: Parameters<(typeof client)['allow-lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAllowListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['allow-lists'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAllowLists<
  TError = Exclude<Awaited<ReturnType<(typeof client)['allow-lists']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['allow-lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['allow-lists']['post']>[0]
          options?: Parameters<(typeof client)['allow-lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAllowListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobsMutationKey() {
  return ['jobs', '/jobs', 'POST'] as const
}

export function getPostJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobs.post>[0]
      options?: Parameters<typeof client.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.jobs.post>[0]
          options?: Parameters<typeof client.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCustomDataIdentifiersMutationKey() {
  return ['custom-data-identifiers', '/custom-data-identifiers', 'POST'] as const
}

export function getPostCustomDataIdentifiersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['custom-data-identifiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['custom-data-identifiers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['custom-data-identifiers']['post']>[0]
      options?: Parameters<(typeof client)['custom-data-identifiers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomDataIdentifiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-data-identifiers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomDataIdentifiers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['custom-data-identifiers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['custom-data-identifiers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['custom-data-identifiers']['post']>[0]
          options?: Parameters<(typeof client)['custom-data-identifiers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomDataIdentifiersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFindingsfiltersQueryKey(
  options?: Parameters<typeof client.findingsfilters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findingsfilters', '/findingsfilters', keyArgs] as const
}

export function getFindingsfiltersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.findingsfilters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findingsfilters.get>>['error'], null>,
>(options?: Parameters<typeof client.findingsfilters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.findingsfilters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFindingsfiltersQueryKey>
  >({
    queryKey: getFindingsfiltersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.findingsfilters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFindingsfilters<
  TData = Extract<Awaited<ReturnType<typeof client.findingsfilters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findingsfilters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.findingsfilters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsfiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.findingsfilters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFindingsfiltersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFindingsfilters<
  TData = Extract<Awaited<ReturnType<typeof client.findingsfilters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findingsfilters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.findingsfilters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsfiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.findingsfilters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFindingsfiltersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFindingsfiltersMutationKey() {
  return ['findingsfilters', '/findingsfilters', 'POST'] as const
}

export function getPostFindingsfiltersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findingsfilters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findingsfilters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findingsfilters.post>[0]
      options?: Parameters<typeof client.findingsfilters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindingsfiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findingsfilters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFindingsfilters<
  TError = Exclude<Awaited<ReturnType<typeof client.findingsfilters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.findingsfilters.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.findingsfilters.post>[0]
          options?: Parameters<typeof client.findingsfilters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFindingsfiltersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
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

export function getPostInvitationsMutationKey() {
  return ['invitations', '/invitations', 'POST'] as const
}

export function getPostInvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitations.post>[0]
      options?: Parameters<typeof client.invitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invitations.post>[0]
          options?: Parameters<typeof client.invitations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMembersQueryKey(options?: Parameters<typeof client.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members', keyArgs] as const
}

export function getMembersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.members.get>>['error'], null>,
>(options?: Parameters<typeof client.members.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMembersQueryKey>
  >({
    queryKey: getMembersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMembers<
  TData = Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.members.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMembers<
  TData = Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.members.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMembersMutationKey() {
  return ['members', '/members', 'POST'] as const
}

export function getPostMembersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.members.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.members.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.members.post>[0]
      options?: Parameters<typeof client.members.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembers<
  TError = Exclude<Awaited<ReturnType<typeof client.members.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.members.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.members.post>[0]
          options?: Parameters<typeof client.members.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFindingsSampleMutationKey() {
  return ['findings', '/findings/sample', 'POST'] as const
}

export function getPostFindingsSampleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.sample.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findings.sample.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findings.sample.post>[0]
      options?: Parameters<typeof client.findings.sample.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindingsSampleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findings.sample.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFindingsSample<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.sample.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.findings.sample.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.findings.sample.post>[0]
          options?: Parameters<typeof client.findings.sample.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFindingsSampleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvitationsDeclineMutationKey() {
  return ['invitations', '/invitations/decline', 'POST'] as const
}

export function getPostInvitationsDeclineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.decline.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.decline.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitations.decline.post>[0]
      options?: Parameters<typeof client.invitations.decline.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations.decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationsDecline<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.decline.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invitations.decline.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invitations.decline.post>[0]
          options?: Parameters<typeof client.invitations.decline.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationsDeclineMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAllowListsIdQueryKey(params: Parameters<(typeof client)['allow-lists']>[0]) {
  return ['allow-lists', '/allow-lists/{id}', params] as const
}

export function getAllowListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['allow-lists']>[0],
  options?: Parameters<ReturnType<(typeof client)['allow-lists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAllowListsIdQueryKey>
  >({
    queryKey: getAllowListsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['allow-lists'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAllowListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['allow-lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllowListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['allow-lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAllowListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAllowListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['allow-lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllowListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['allow-lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAllowListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAllowListsIdMutationKey() {
  return ['allow-lists', '/allow-lists/{id}', 'PUT'] as const
}

export function getPutAllowListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['allow-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['allow-lists']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['allow-lists']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAllowListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['allow-lists'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAllowListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['allow-lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['allow-lists']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['allow-lists']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAllowListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAllowListsIdMutationKey() {
  return ['allow-lists', '/allow-lists/{id}', 'DELETE'] as const
}

export function getDeleteAllowListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['allow-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['allow-lists']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['allow-lists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAllowListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['allow-lists'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAllowListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['allow-lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['allow-lists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['allow-lists']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['allow-lists']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAllowListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomDataIdentifiersIdQueryKey(
  params: Parameters<(typeof client)['custom-data-identifiers']>[0],
) {
  return ['custom-data-identifiers', '/custom-data-identifiers/{id}', params] as const
}

export function getCustomDataIdentifiersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-data-identifiers']>[0],
  options?: Parameters<ReturnType<(typeof client)['custom-data-identifiers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomDataIdentifiersIdQueryKey>
  >({
    queryKey: getCustomDataIdentifiersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['custom-data-identifiers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomDataIdentifiersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-data-identifiers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomDataIdentifiersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['custom-data-identifiers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomDataIdentifiersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomDataIdentifiersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-data-identifiers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomDataIdentifiersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['custom-data-identifiers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomDataIdentifiersIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCustomDataIdentifiersIdMutationKey() {
  return ['custom-data-identifiers', '/custom-data-identifiers/{id}', 'DELETE'] as const
}

export function getDeleteCustomDataIdentifiersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['custom-data-identifiers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['custom-data-identifiers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['custom-data-identifiers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomDataIdentifiersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-data-identifiers'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomDataIdentifiersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['custom-data-identifiers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-data-identifiers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['custom-data-identifiers']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['custom-data-identifiers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomDataIdentifiersIdMutationOptions<TError, TOnMutateResult>(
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

export function getFindingsfiltersIdQueryKey(params: Parameters<typeof client.findingsfilters>[0]) {
  return ['findingsfilters', '/findingsfilters/{id}', params] as const
}

export function getFindingsfiltersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.findingsfilters>[0],
  options?: Parameters<ReturnType<typeof client.findingsfilters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFindingsfiltersIdQueryKey>
  >({
    queryKey: getFindingsfiltersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .findingsfilters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFindingsfiltersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.findingsfilters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsfiltersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.findingsfilters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFindingsfiltersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFindingsfiltersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.findingsfilters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsfiltersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.findingsfilters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFindingsfiltersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFindingsfiltersIdMutationKey() {
  return ['findingsfilters', '/findingsfilters/{id}', 'DELETE'] as const
}

export function getDeleteFindingsfiltersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.findingsfilters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.findingsfilters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.findingsfilters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFindingsfiltersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findingsfilters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFindingsfiltersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.findingsfilters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.findingsfilters>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.findingsfilters>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFindingsfiltersIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchFindingsfiltersIdMutationKey() {
  return ['findingsfilters', '/findingsfilters/{id}', 'PATCH'] as const
}

export function getPatchFindingsfiltersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.findingsfilters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.findingsfilters>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.findingsfilters>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFindingsfiltersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findingsfilters(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFindingsfiltersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.findingsfilters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findingsfilters>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.findingsfilters>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.findingsfilters>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFindingsfiltersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvitationsDeleteMutationKey() {
  return ['invitations', '/invitations/delete', 'POST'] as const
}

export function getPostInvitationsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitations.delete.post>[0]
      options?: Parameters<typeof client.invitations.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invitations.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invitations.delete.post>[0]
          options?: Parameters<typeof client.invitations.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMembersIdQueryKey(params: Parameters<typeof client.members>[0]) {
  return ['members', '/members/{id}', params] as const
}

export function getMembersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options?: Parameters<ReturnType<typeof client.members>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMembersIdQueryKey>
  >({
    queryKey: getMembersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .members(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMembersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMembersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMembersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMembersIdMutationKey() {
  return ['members', '/members/{id}', 'DELETE'] as const
}

export function getDeleteMembersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.members>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMembersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.members>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.members>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMembersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatasourcesS3MutationKey() {
  return ['datasources', '/datasources/s3', 'POST'] as const
}

export function getPostDatasourcesS3MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.s3.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datasources.s3.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datasources.s3.post>[0]
      options?: Parameters<typeof client.datasources.s3.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasourcesS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources.s3.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasourcesS3<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.s3.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.datasources.s3.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.datasources.s3.post>[0]
          options?: Parameters<typeof client.datasources.s3.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasourcesS3MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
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

export function getPatchJobsJobIdMutationKey() {
  return ['jobs', '/jobs/{jobId}', 'PATCH'] as const
}

export function getPatchJobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchJobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchJobsJobIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminConfigurationQueryKey() {
  return ['admin', '/admin/configuration'] as const
}

export function getAdminConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.configuration.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.configuration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.configuration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConfigurationQueryKey>
  >({
    queryKey: getAdminConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.configuration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.configuration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchAdminConfigurationMutationKey() {
  return ['admin', '/admin/configuration', 'PATCH'] as const
}

export function getPatchAdminConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.configuration.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.configuration.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.configuration.patch>[0]
      options?: Parameters<typeof client.admin.configuration.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdminConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.configuration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAdminConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.configuration.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.configuration.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.configuration.patch>[0]
          options?: Parameters<typeof client.admin.configuration.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAdminConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMacieQueryKey() {
  return ['macie', '/macie'] as const
}

export function getMacieQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.macie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macie.get>>['error'], null>,
>(options?: Parameters<typeof client.macie.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.macie.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMacieQueryKey>
  >({
    queryKey: getMacieQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.macie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMacie<
  TData = Extract<Awaited<ReturnType<typeof client.macie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macie.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.macie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMacieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMacie<
  TData = Extract<Awaited<ReturnType<typeof client.macie.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macie.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macie.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.macie.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMacieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMacieMutationKey() {
  return ['macie', '/macie', 'POST'] as const
}

export function getPostMacieMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.macie.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.macie.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.macie.post>[0]
      options?: Parameters<typeof client.macie.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMacieMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.macie.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMacie<
  TError = Exclude<Awaited<ReturnType<typeof client.macie.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.macie.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.macie.post>[0]
          options?: Parameters<typeof client.macie.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMacieMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMacieMutationKey() {
  return ['macie', '/macie', 'DELETE'] as const
}

export function getDeleteMacieMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.macie.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.macie.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.macie.delete>[0]
      options?: Parameters<typeof client.macie.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMacieMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.macie.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMacie<
  TError = Exclude<Awaited<ReturnType<typeof client.macie.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.macie.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.macie.delete>[0]
          options?: Parameters<typeof client.macie.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMacieMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMacieMutationKey() {
  return ['macie', '/macie', 'PATCH'] as const
}

export function getPatchMacieMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.macie.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.macie.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.macie.patch>[0]
      options?: Parameters<typeof client.macie.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMacieMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.macie.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMacie<
  TError = Exclude<Awaited<ReturnType<typeof client.macie.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.macie.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.macie.patch>[0]
          options?: Parameters<typeof client.macie.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMacieMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminAdminAccountIdMutationKey() {
  return ['admin#adminAccountId', '/admin#adminAccountId', 'DELETE'] as const
}

export function getDeleteAdminAdminAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin#adminAccountId']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin#adminAccountId']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['admin#adminAccountId']['delete']>[0]
      options: Parameters<(typeof client)['admin#adminAccountId']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminAdminAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin#adminAccountId'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminAdminAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin#adminAccountId']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin#adminAccountId']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['admin#adminAccountId']['delete']>[0]
          options: Parameters<(typeof client)['admin#adminAccountId']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminAdminAccountIdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdministratorDisassociateMutationKey() {
  return ['administrator', '/administrator/disassociate', 'POST'] as const
}

export function getPostAdministratorDisassociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.administrator.disassociate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.administrator.disassociate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.administrator.disassociate.post>[0]
      options?: Parameters<typeof client.administrator.disassociate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministratorDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administrator.disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministratorDisassociate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.administrator.disassociate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.administrator.disassociate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.administrator.disassociate.post>[0]
          options?: Parameters<typeof client.administrator.disassociate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministratorDisassociateMutationOptions<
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

export function getPostMasterDisassociateMutationKey() {
  return ['master', '/master/disassociate', 'POST'] as const
}

export function getPostMasterDisassociateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.master.disassociate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.master.disassociate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.master.disassociate.post>[0]
      options?: Parameters<typeof client.master.disassociate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMasterDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.master.disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMasterDisassociate<
  TError = Exclude<Awaited<ReturnType<typeof client.master.disassociate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.master.disassociate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.master.disassociate.post>[0]
          options?: Parameters<typeof client.master.disassociate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMasterDisassociateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMembersDisassociateIdMutationKey() {
  return ['members', '/members/disassociate/{id}', 'POST'] as const
}

export function getPostMembersDisassociateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members.disassociate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.members.disassociate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.members.disassociate>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.members.disassociate>['post']>[0]
      options?: Parameters<ReturnType<typeof client.members.disassociate>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersDisassociateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members.disassociate(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersDisassociateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.members.disassociate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.members.disassociate>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.members.disassociate>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.members.disassociate>['post']>[0]
          options?: Parameters<ReturnType<typeof client.members.disassociate>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersDisassociateIdMutationOptions<TError, TOnMutateResult>(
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

export function getAdminQueryKey(options?: Parameters<typeof client.admin.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin', keyArgs] as const
}

export function getAdminQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminQueryKey>
  >({
    queryKey: getAdminQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdmin<
  TData = Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdmin<
  TData = Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminMutationKey() {
  return ['admin', '/admin', 'POST'] as const
}

export function getPostAdminMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.post>[0]
      options?: Parameters<typeof client.admin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdmin<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.post>[0]
          options?: Parameters<typeof client.admin.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdministratorQueryKey() {
  return ['administrator', '/administrator'] as const
}

export function getAdministratorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administrator.get>>['error'], null>,
>(options?: Parameters<typeof client.administrator.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdministratorQueryKey>
  >({
    queryKey: getAdministratorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.administrator.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdministrator<
  TData = Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administrator.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdministratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.administrator.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdministratorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdministrator<
  TData = Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administrator.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdministratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.administrator.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdministratorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAutomatedDiscoveryConfigurationQueryKey() {
  return ['automated-discovery', '/automated-discovery/configuration'] as const
}

export function getAutomatedDiscoveryConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['automated-discovery']['configuration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomatedDiscoveryConfigurationQueryKey>
  >({
    queryKey: getAutomatedDiscoveryConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['automated-discovery'].configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAutomatedDiscoveryConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomatedDiscoveryConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['automated-discovery']['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutomatedDiscoveryConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomatedDiscoveryConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomatedDiscoveryConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['automated-discovery']['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomatedDiscoveryConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAutomatedDiscoveryConfigurationMutationKey() {
  return ['automated-discovery', '/automated-discovery/configuration', 'PUT'] as const
}

export function getPutAutomatedDiscoveryConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['automated-discovery']['configuration']['put']>[0]
      options?: Parameters<(typeof client)['automated-discovery']['configuration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomatedDiscoveryConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['automated-discovery'].configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomatedDiscoveryConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['automated-discovery']['configuration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['automated-discovery']['configuration']['put']>[0]
          options?: Parameters<(typeof client)['automated-discovery']['configuration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAutomatedDiscoveryConfigurationMutationOptions<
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

export function getPostDatasourcesS3StatisticsMutationKey() {
  return ['datasources', '/datasources/s3/statistics', 'POST'] as const
}

export function getPostDatasourcesS3StatisticsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.datasources.s3.statistics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.datasources.s3.statistics.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.datasources.s3.statistics.post>[0]
      options?: Parameters<typeof client.datasources.s3.statistics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasourcesS3StatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources.s3.statistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasourcesS3Statistics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.datasources.s3.statistics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.datasources.s3.statistics.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.datasources.s3.statistics.post>[0]
          options?: Parameters<typeof client.datasources.s3.statistics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasourcesS3StatisticsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClassificationExportConfigurationQueryKey() {
  return ['classification-export-configuration', '/classification-export-configuration'] as const
}

export function getClassificationExportConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['classification-export-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['classification-export-configuration']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['classification-export-configuration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['classification-export-configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationExportConfigurationQueryKey>
  >({
    queryKey: getClassificationExportConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['classification-export-configuration'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationExportConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['classification-export-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['classification-export-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['classification-export-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationExportConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['classification-export-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationExportConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationExportConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['classification-export-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['classification-export-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['classification-export-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationExportConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['classification-export-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationExportConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutClassificationExportConfigurationMutationKey() {
  return [
    'classification-export-configuration',
    '/classification-export-configuration',
    'PUT',
  ] as const
}

export function getPutClassificationExportConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['classification-export-configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['classification-export-configuration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['classification-export-configuration']['put']>[0]
      options?: Parameters<(typeof client)['classification-export-configuration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClassificationExportConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['classification-export-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClassificationExportConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['classification-export-configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['classification-export-configuration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['classification-export-configuration']['put']>[0]
          options?: Parameters<(typeof client)['classification-export-configuration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClassificationExportConfigurationMutationOptions<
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

export function getClassificationScopesIdQueryKey(
  params: Parameters<(typeof client)['classification-scopes']>[0],
) {
  return ['classification-scopes', '/classification-scopes/{id}', params] as const
}

export function getClassificationScopesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['classification-scopes']>[0],
  options?: Parameters<ReturnType<(typeof client)['classification-scopes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationScopesIdQueryKey>
  >({
    queryKey: getClassificationScopesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['classification-scopes'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationScopesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['classification-scopes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationScopesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['classification-scopes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassificationScopesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassificationScopesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['classification-scopes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationScopesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['classification-scopes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassificationScopesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchClassificationScopesIdMutationKey() {
  return ['classification-scopes', '/classification-scopes/{id}', 'PATCH'] as const
}

export function getPatchClassificationScopesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['classification-scopes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['classification-scopes']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['classification-scopes']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchClassificationScopesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['classification-scopes'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchClassificationScopesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['classification-scopes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['classification-scopes']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['classification-scopes']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['classification-scopes']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchClassificationScopesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostFindingsStatisticsMutationKey() {
  return ['findings', '/findings/statistics', 'POST'] as const
}

export function getPostFindingsStatisticsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findings.statistics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findings.statistics.post>[0]
      options?: Parameters<typeof client.findings.statistics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindingsStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findings.statistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFindingsStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.findings.statistics.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.findings.statistics.post>[0]
          options?: Parameters<typeof client.findings.statistics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFindingsStatisticsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFindingsDescribeMutationKey() {
  return ['findings', '/findings/describe', 'POST'] as const
}

export function getPostFindingsDescribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.describe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findings.describe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findings.describe.post>[0]
      options?: Parameters<typeof client.findings.describe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindingsDescribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findings.describe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFindingsDescribe<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.describe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.findings.describe.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.findings.describe.post>[0]
          options?: Parameters<typeof client.findings.describe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFindingsDescribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFindingsPublicationConfigurationQueryKey() {
  return ['findings-publication-configuration', '/findings-publication-configuration'] as const
}

export function getFindingsPublicationConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['findings-publication-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['findings-publication-configuration']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['findings-publication-configuration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['findings-publication-configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFindingsPublicationConfigurationQueryKey>
  >({
    queryKey: getFindingsPublicationConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['findings-publication-configuration'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFindingsPublicationConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['findings-publication-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['findings-publication-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['findings-publication-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsPublicationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['findings-publication-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFindingsPublicationConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFindingsPublicationConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['findings-publication-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['findings-publication-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['findings-publication-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsPublicationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['findings-publication-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFindingsPublicationConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutFindingsPublicationConfigurationMutationKey() {
  return [
    'findings-publication-configuration',
    '/findings-publication-configuration',
    'PUT',
  ] as const
}

export function getPutFindingsPublicationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['findings-publication-configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['findings-publication-configuration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['findings-publication-configuration']['put']>[0]
      options?: Parameters<(typeof client)['findings-publication-configuration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFindingsPublicationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['findings-publication-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFindingsPublicationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['findings-publication-configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['findings-publication-configuration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['findings-publication-configuration']['put']>[0]
          options?: Parameters<(typeof client)['findings-publication-configuration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFindingsPublicationConfigurationMutationOptions<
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

export function getInvitationsCountQueryKey() {
  return ['invitations', '/invitations/count'] as const
}

export function getInvitationsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.invitations.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.count.get>>['error'], null>,
>(options?: Parameters<typeof client.invitations.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitationsCountQueryKey>
  >({
    queryKey: getInvitationsCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invitations.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvitationsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.invitations.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitationsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitationsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.invitations.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitationsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterQueryKey() {
  return ['master', '/master'] as const
}

export function getMasterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.get>>['error'], null>,
>(options?: Parameters<typeof client.master.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterQueryKey>
  >({
    queryKey: getMasterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMaster<
  TData = Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.master.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMaster<
  TData = Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.master.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourceProfilesResourceArnQueryKey(
  options: Parameters<(typeof client)['resource-profiles#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resource-profiles#resourceArn', '/resource-profiles#resourceArn', keyArgs] as const
}

export function getResourceProfilesResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['resource-profiles#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourceProfilesResourceArnQueryKey>
  >({
    queryKey: getResourceProfilesResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['resource-profiles#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourceProfilesResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceProfilesResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['resource-profiles#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getResourceProfilesResourceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourceProfilesResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceProfilesResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['resource-profiles#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getResourceProfilesResourceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchResourceProfilesResourceArnMutationKey() {
  return ['resource-profiles#resourceArn', '/resource-profiles#resourceArn', 'PATCH'] as const
}

export function getPatchResourceProfilesResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['resource-profiles#resourceArn']['patch']>[0]
      options: Parameters<(typeof client)['resource-profiles#resourceArn']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchResourceProfilesResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['resource-profiles#resourceArn'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchResourceProfilesResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['resource-profiles#resourceArn']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['resource-profiles#resourceArn']['patch']>[0]
          options: Parameters<(typeof client)['resource-profiles#resourceArn']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchResourceProfilesResourceArnMutationOptions<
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

export function getRevealConfigurationQueryKey() {
  return ['reveal-configuration', '/reveal-configuration'] as const
}

export function getRevealConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reveal-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reveal-configuration']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['reveal-configuration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reveal-configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRevealConfigurationQueryKey>
  >({
    queryKey: getRevealConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['reveal-configuration'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRevealConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reveal-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reveal-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reveal-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRevealConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['reveal-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRevealConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRevealConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reveal-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reveal-configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reveal-configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRevealConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['reveal-configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRevealConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRevealConfigurationMutationKey() {
  return ['reveal-configuration', '/reveal-configuration', 'PUT'] as const
}

export function getPutRevealConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reveal-configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reveal-configuration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['reveal-configuration']['put']>[0]
      options?: Parameters<(typeof client)['reveal-configuration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRevealConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reveal-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRevealConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reveal-configuration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reveal-configuration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['reveal-configuration']['put']>[0]
          options?: Parameters<(typeof client)['reveal-configuration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRevealConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFindingsFindingIdRevealQueryKey(params: Parameters<typeof client.findings>[0]) {
  return ['findings', '/findings/{findingId}/reveal', params] as const
}

export function getFindingsFindingIdRevealQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.findings>[0],
  options?: Parameters<ReturnType<typeof client.findings>['reveal']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFindingsFindingIdRevealQueryKey>
  >({
    queryKey: getFindingsFindingIdRevealQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .findings(params)
        .reveal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFindingsFindingIdReveal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.findings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsFindingIdRevealQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.findings>['reveal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFindingsFindingIdRevealQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFindingsFindingIdReveal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.findings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsFindingIdRevealQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.findings>['reveal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFindingsFindingIdRevealQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFindingsFindingIdRevealAvailabilityQueryKey(
  params: Parameters<typeof client.findings>[0],
) {
  return ['findings', '/findings/{findingId}/reveal/availability', params] as const
}

export function getFindingsFindingIdRevealAvailabilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['availability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.findings>['reveal']['availability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.findings>[0],
  options?: Parameters<ReturnType<typeof client.findings>['reveal']['availability']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['availability']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFindingsFindingIdRevealAvailabilityQueryKey>
  >({
    queryKey: getFindingsFindingIdRevealAvailabilityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .findings(params)
        .reveal.availability.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFindingsFindingIdRevealAvailability<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['availability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.findings>['reveal']['availability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.findings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['availability']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsFindingIdRevealAvailabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.findings>['reveal']['availability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFindingsFindingIdRevealAvailabilityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFindingsFindingIdRevealAvailability<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['availability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.findings>['reveal']['availability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.findings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findings>['reveal']['availability']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingsFindingIdRevealAvailabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.findings>['reveal']['availability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFindingsFindingIdRevealAvailabilityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTemplatesSensitivityInspectionsIdQueryKey(
  params: Parameters<(typeof client.templates)['sensitivity-inspections']>[0],
) {
  return ['templates', '/templates/sensitivity-inspections/{id}', params] as const
}

export function getTemplatesSensitivityInspectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.templates)['sensitivity-inspections']>[0],
  options?: Parameters<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesSensitivityInspectionsIdQueryKey>
  >({
    queryKey: getTemplatesSensitivityInspectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates['sensitivity-inspections'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTemplatesSensitivityInspectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.templates)['sensitivity-inspections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesSensitivityInspectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTemplatesSensitivityInspectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTemplatesSensitivityInspectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.templates)['sensitivity-inspections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesSensitivityInspectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.templates)['sensitivity-inspections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTemplatesSensitivityInspectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTemplatesSensitivityInspectionsIdMutationKey() {
  return ['templates', '/templates/sensitivity-inspections/{id}', 'PUT'] as const
}

export function getPutTemplatesSensitivityInspectionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.templates)['sensitivity-inspections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.templates)['sensitivity-inspections']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.templates)['sensitivity-inspections']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTemplatesSensitivityInspectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates['sensitivity-inspections'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutTemplatesSensitivityInspectionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.templates)['sensitivity-inspections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.templates)['sensitivity-inspections']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.templates)['sensitivity-inspections']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.templates)['sensitivity-inspections']>['put']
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
  const mutationDefaults = getPutTemplatesSensitivityInspectionsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsageStatisticsMutationKey() {
  return ['usage', '/usage/statistics', 'POST'] as const
}

export function getPostUsageStatisticsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.usage.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.usage.statistics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.usage.statistics.post>[0]
      options?: Parameters<typeof client.usage.statistics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsageStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usage.statistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsageStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.usage.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.usage.statistics.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.usage.statistics.post>[0]
          options?: Parameters<typeof client.usage.statistics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsageStatisticsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsageQueryKey(options?: Parameters<typeof client.usage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usage', '/usage', keyArgs] as const
}

export function getUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage.get>>['error'], null>,
>(options?: Parameters<typeof client.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsageQueryKey>
  >({
    queryKey: getUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsage<
  TData = Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsage<
  TData = Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostJobsListMutationKey() {
  return ['jobs', '/jobs/list', 'POST'] as const
}

export function getPostJobsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobs.list.post>[0]
      options?: Parameters<typeof client.jobs.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsList<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.list.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.jobs.list.post>[0]
          options?: Parameters<typeof client.jobs.list.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobsListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClassificationScopesQueryKey(
  options?: Parameters<(typeof client)['classification-scopes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['classification-scopes', '/classification-scopes', keyArgs] as const
}

export function getClassificationScopesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['classification-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['classification-scopes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['classification-scopes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['classification-scopes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationScopesQueryKey>
  >({
    queryKey: getClassificationScopesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['classification-scopes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClassificationScopes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['classification-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['classification-scopes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['classification-scopes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationScopesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['classification-scopes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClassificationScopesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClassificationScopes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['classification-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['classification-scopes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['classification-scopes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassificationScopesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['classification-scopes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClassificationScopesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCustomDataIdentifiersListMutationKey() {
  return ['custom-data-identifiers', '/custom-data-identifiers/list', 'POST'] as const
}

export function getPostCustomDataIdentifiersListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['custom-data-identifiers']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['custom-data-identifiers']['list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['custom-data-identifiers']['list']['post']>[0]
      options?: Parameters<(typeof client)['custom-data-identifiers']['list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomDataIdentifiersListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-data-identifiers'].list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomDataIdentifiersList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['custom-data-identifiers']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['custom-data-identifiers']['list']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['custom-data-identifiers']['list']['post']>[0]
          options?: Parameters<(typeof client)['custom-data-identifiers']['list']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomDataIdentifiersListMutationOptions<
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

export function getPostFindingsMutationKey() {
  return ['findings', '/findings', 'POST'] as const
}

export function getPostFindingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findings.post>[0]
      options?: Parameters<typeof client.findings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFindings<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.findings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.findings.post>[0]
          options?: Parameters<typeof client.findings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFindingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostManagedDataIdentifiersListMutationKey() {
  return ['managed-data-identifiers', '/managed-data-identifiers/list', 'POST'] as const
}

export function getPostManagedDataIdentifiersListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['managed-data-identifiers']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['managed-data-identifiers']['list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['managed-data-identifiers']['list']['post']>[0]
      options?: Parameters<(typeof client)['managed-data-identifiers']['list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagedDataIdentifiersListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['managed-data-identifiers'].list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagedDataIdentifiersList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['managed-data-identifiers']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['managed-data-identifiers']['list']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['managed-data-identifiers']['list']['post']>[0]
          options?: Parameters<(typeof client)['managed-data-identifiers']['list']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManagedDataIdentifiersListMutationOptions<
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

export function getResourceProfilesArtifactsResourceArnQueryKey(
  options: Parameters<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resource-profiles', '/resource-profiles/artifacts#resourceArn', keyArgs] as const
}

export function getResourceProfilesArtifactsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourceProfilesArtifactsResourceArnQueryKey>
  >({
    queryKey: getResourceProfilesArtifactsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['resource-profiles']['artifacts#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourceProfilesArtifactsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceProfilesArtifactsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getResourceProfilesArtifactsResourceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourceProfilesArtifactsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceProfilesArtifactsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['resource-profiles']['artifacts#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getResourceProfilesArtifactsResourceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourceProfilesDetectionsResourceArnQueryKey(
  options: Parameters<(typeof client)['resource-profiles']['detections#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resource-profiles', '/resource-profiles/detections#resourceArn', keyArgs] as const
}

export function getResourceProfilesDetectionsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['resource-profiles']['detections#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourceProfilesDetectionsResourceArnQueryKey>
  >({
    queryKey: getResourceProfilesDetectionsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['resource-profiles']['detections#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourceProfilesDetectionsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceProfilesDetectionsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['resource-profiles']['detections#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getResourceProfilesDetectionsResourceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourceProfilesDetectionsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceProfilesDetectionsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['resource-profiles']['detections#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getResourceProfilesDetectionsResourceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchResourceProfilesDetectionsResourceArnMutationKey() {
  return ['resource-profiles', '/resource-profiles/detections#resourceArn', 'PATCH'] as const
}

export function getPatchResourceProfilesDetectionsResourceArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['resource-profiles']['detections#resourceArn']['patch']>[0]
      options: Parameters<
        (typeof client)['resource-profiles']['detections#resourceArn']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchResourceProfilesDetectionsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['resource-profiles']['detections#resourceArn'].patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchResourceProfilesDetectionsResourceArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['resource-profiles']['detections#resourceArn']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['resource-profiles']['detections#resourceArn']['patch']
          >[0]
          options: Parameters<
            (typeof client)['resource-profiles']['detections#resourceArn']['patch']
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
  const mutationDefaults = getPatchResourceProfilesDetectionsResourceArnMutationOptions<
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

export function getTemplatesSensitivityInspectionsQueryKey(
  options?: Parameters<(typeof client.templates)['sensitivity-inspections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/sensitivity-inspections', keyArgs] as const
}

export function getTemplatesSensitivityInspectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.templates)['sensitivity-inspections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.templates)['sensitivity-inspections']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.templates)['sensitivity-inspections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.templates)['sensitivity-inspections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesSensitivityInspectionsQueryKey>
  >({
    queryKey: getTemplatesSensitivityInspectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates['sensitivity-inspections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTemplatesSensitivityInspections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.templates)['sensitivity-inspections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.templates)['sensitivity-inspections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.templates)['sensitivity-inspections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesSensitivityInspectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.templates)['sensitivity-inspections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTemplatesSensitivityInspectionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTemplatesSensitivityInspections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.templates)['sensitivity-inspections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.templates)['sensitivity-inspections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.templates)['sensitivity-inspections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTemplatesSensitivityInspectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.templates)['sensitivity-inspections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTemplatesSensitivityInspectionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getPostDatasourcesSearchResourcesMutationKey() {
  return ['datasources', '/datasources/search-resources', 'POST'] as const
}

export function getPostDatasourcesSearchResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.datasources)['search-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.datasources)['search-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.datasources)['search-resources']['post']>[0]
      options?: Parameters<(typeof client.datasources)['search-resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasourcesSearchResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources['search-resources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasourcesSearchResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.datasources)['search-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.datasources)['search-resources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.datasources)['search-resources']['post']>[0]
          options?: Parameters<(typeof client.datasources)['search-resources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasourcesSearchResourcesMutationOptions<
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

export function getPostCustomDataIdentifiersTestMutationKey() {
  return ['custom-data-identifiers', '/custom-data-identifiers/test', 'POST'] as const
}

export function getPostCustomDataIdentifiersTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['custom-data-identifiers']['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['custom-data-identifiers']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['custom-data-identifiers']['test']['post']>[0]
      options?: Parameters<(typeof client)['custom-data-identifiers']['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomDataIdentifiersTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-data-identifiers'].test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomDataIdentifiersTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['custom-data-identifiers']['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['custom-data-identifiers']['test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['custom-data-identifiers']['test']['post']>[0]
          options?: Parameters<(typeof client)['custom-data-identifiers']['test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomDataIdentifiersTestMutationOptions<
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

export function getPatchMacieMembersIdMutationKey() {
  return ['macie', '/macie/members/{id}', 'PATCH'] as const
}

export function getPatchMacieMembersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.macie.members>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.macie.members>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.macie.members>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.macie.members>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.macie.members>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMacieMembersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.macie.members(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMacieMembersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.macie.members>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.macie.members>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.macie.members>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.macie.members>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.macie.members>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMacieMembersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
