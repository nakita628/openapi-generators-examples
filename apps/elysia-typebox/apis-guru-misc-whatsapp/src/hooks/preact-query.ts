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

export function getAccountKey() {
  return ['account'] as const
}

export function getCertificatesKey() {
  return ['certificates'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getMediaKey() {
  return ['media'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getSupportKey() {
  return ['support'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getPostAccountMutationKey() {
  return ['account', '/account', 'POST'] as const
}

export function getPostAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.post>[0]
      options?: Parameters<typeof client.account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.post>[0]
          options?: Parameters<typeof client.account.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountShardsMutationKey() {
  return ['account', '/account/shards', 'POST'] as const
}

export function getPostAccountShardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.shards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.shards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.shards.post>[0]
      options?: Parameters<typeof client.account.shards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountShardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.shards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountShards<
  TError = Exclude<Awaited<ReturnType<typeof client.account.shards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.shards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.shards.post>[0]
          options?: Parameters<typeof client.account.shards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountShardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountVerifyMutationKey() {
  return ['account', '/account/verify', 'POST'] as const
}

export function getPostAccountVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.verify.post>[0]
      options?: Parameters<typeof client.account.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.verify.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.verify.post>[0]
          options?: Parameters<typeof client.account.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCertificatesExternalMutationKey() {
  return ['certificates', '/certificates/external', 'POST'] as const
}

export function getPostCertificatesExternalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.external.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.certificates.external.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.certificates.external.post>[0]
      options?: Parameters<typeof client.certificates.external.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCertificatesExternalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.certificates.external.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCertificatesExternal<
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.external.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.certificates.external.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.certificates.external.post>[0]
          options?: Parameters<typeof client.certificates.external.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCertificatesExternalMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCertificatesExternalCaQueryKey() {
  return ['certificates', '/certificates/external/ca'] as const
}

export function getCertificatesExternalCaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.certificates.external.ca.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.external.ca.get>>['error'], null>,
>(options?: Parameters<typeof client.certificates.external.ca.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.certificates.external.ca.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCertificatesExternalCaQueryKey>
  >({
    queryKey: getCertificatesExternalCaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.certificates.external.ca.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCertificatesExternalCa<
  TData = Extract<
    Awaited<ReturnType<typeof client.certificates.external.ca.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.external.ca.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.certificates.external.ca.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesExternalCaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.certificates.external.ca.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCertificatesExternalCaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCertificatesExternalCa<
  TData = Extract<
    Awaited<ReturnType<typeof client.certificates.external.ca.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.external.ca.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.certificates.external.ca.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesExternalCaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.certificates.external.ca.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCertificatesExternalCaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCertificatesWebhooksCaQueryKey() {
  return ['certificates', '/certificates/webhooks/ca'] as const
}

export function getCertificatesWebhooksCaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.certificates.webhooks.ca.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.webhooks.ca.get>>['error'], null>,
>(options?: Parameters<typeof client.certificates.webhooks.ca.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.certificates.webhooks.ca.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCertificatesWebhooksCaQueryKey>
  >({
    queryKey: getCertificatesWebhooksCaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.certificates.webhooks.ca.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCertificatesWebhooksCa<
  TData = Extract<
    Awaited<ReturnType<typeof client.certificates.webhooks.ca.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.webhooks.ca.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.certificates.webhooks.ca.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesWebhooksCaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.certificates.webhooks.ca.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCertificatesWebhooksCaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCertificatesWebhooksCa<
  TData = Extract<
    Awaited<ReturnType<typeof client.certificates.webhooks.ca.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.webhooks.ca.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.certificates.webhooks.ca.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesWebhooksCaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.certificates.webhooks.ca.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCertificatesWebhooksCaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCertificatesWebhooksCaMutationKey() {
  return ['certificates', '/certificates/webhooks/ca', 'POST'] as const
}

export function getPostCertificatesWebhooksCaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.webhooks.ca.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.certificates.webhooks.ca.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.certificates.webhooks.ca.post>[0]
      options?: Parameters<typeof client.certificates.webhooks.ca.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCertificatesWebhooksCaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.certificates.webhooks.ca.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCertificatesWebhooksCa<
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.webhooks.ca.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.certificates.webhooks.ca.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.certificates.webhooks.ca.post>[0]
          options?: Parameters<typeof client.certificates.webhooks.ca.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCertificatesWebhooksCaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCertificatesWebhooksCaMutationKey() {
  return ['certificates', '/certificates/webhooks/ca', 'DELETE'] as const
}

export function getDeleteCertificatesWebhooksCaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.certificates.webhooks.ca.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.certificates.webhooks.ca.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.certificates.webhooks.ca.delete>[0]
      options?: Parameters<typeof client.certificates.webhooks.ca.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCertificatesWebhooksCaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.certificates.webhooks.ca.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCertificatesWebhooksCa<
  TError = Exclude<
    Awaited<ReturnType<typeof client.certificates.webhooks.ca.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.certificates.webhooks.ca.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.certificates.webhooks.ca.delete>[0]
          options?: Parameters<typeof client.certificates.webhooks.ca.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCertificatesWebhooksCaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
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

export function getGroupsQueryKey() {
  return ['groups', '/groups'] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.post>[0]
          options?: Parameters<typeof client.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsGroupIdQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{GroupId}', params] as const
}

export function getGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdQueryKey>
  >({
    queryKey: getGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{GroupId}', 'PUT'] as const
}

export function getPutGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGroupsGroupIdAdminsMutationKey() {
  return ['groups', '/groups/{GroupId}/admins', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdAdminsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['admins']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['admins']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['admins']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['admins']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdAdminsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).admins.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['admins']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['admins']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['admins']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['admins']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsGroupIdAdminsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchGroupsGroupIdAdminsMutationKey() {
  return ['groups', '/groups/{GroupId}/admins', 'PATCH'] as const
}

export function getPatchGroupsGroupIdAdminsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['admins']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['admins']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['admins']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['admins']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupsGroupIdAdminsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).admins.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupsGroupIdAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['admins']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['admins']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['admins']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['admins']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGroupsGroupIdAdminsMutationOptions<TError, TOnMutateResult>(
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

export function getGroupsGroupIdIconQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{GroupId}/icon', params] as const
}

export function getGroupsGroupIdIconQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['icon']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdIconQueryKey>
  >({
    queryKey: getGroupsGroupIdIconQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .icon.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdIcon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdIconQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['icon']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsGroupIdIconQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdIcon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdIconQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['icon']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsGroupIdIconQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsGroupIdIconMutationKey() {
  return ['groups', '/groups/{GroupId}/icon', 'POST'] as const
}

export function getPostGroupsGroupIdIconMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['icon']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['icon']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdIconMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).icon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdIcon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['icon']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['icon']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsGroupIdIconMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGroupsGroupIdIconMutationKey() {
  return ['groups', '/groups/{GroupId}/icon', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdIconMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['icon']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['icon']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdIconMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).icon.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdIcon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['icon']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['icon']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['icon']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsGroupIdIconMutationOptions<TError, TOnMutateResult>(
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

export function getGroupsGroupIdInviteQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{GroupId}/invite', params] as const
}

export function getGroupsGroupIdInviteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['invite']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdInviteQueryKey>
  >({
    queryKey: getGroupsGroupIdInviteQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .invite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdInvite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdInviteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['invite']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdInviteQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdInvite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdInviteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['invite']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdInviteQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteGroupsGroupIdInviteMutationKey() {
  return ['groups', '/groups/{GroupId}/invite', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['invite']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['invite']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).invite.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['invite']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['invite']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['invite']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsGroupIdInviteMutationOptions<TError, TOnMutateResult>(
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

export function getPostGroupsGroupIdLeaveMutationKey() {
  return ['groups', '/groups/{GroupId}/leave', 'POST'] as const
}

export function getPostGroupsGroupIdLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['leave']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['leave']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['leave']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['leave']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsGroupIdLeaveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGroupsGroupIdParticipantsMutationKey() {
  return ['groups', '/groups/{GroupId}/participants', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['participants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['participants']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['participants']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['participants']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).participants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['participants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['participants']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['participants']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['participants']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsGroupIdParticipantsMutationOptions<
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

export function getPostMediaMutationKey() {
  return ['media', '/media', 'POST'] as const
}

export function getPostMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.media.post>[0]
      options?: Parameters<typeof client.media.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.media.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.media.post>[0]
          options?: Parameters<typeof client.media.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMediaMediaIdQueryKey(params: Parameters<typeof client.media>[0]) {
  return ['media', '/media/{MediaId}', params] as const
}

export function getMediaMediaIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: Parameters<ReturnType<typeof client.media>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMediaMediaIdQueryKey>
  >({
    queryKey: getMediaMediaIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .media(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMediaMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaMediaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMediaMediaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMediaMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaMediaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMediaMediaIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMediaMediaIdMutationKey() {
  return ['media', '/media/{MediaId}', 'DELETE'] as const
}

export function getDeleteMediaMediaIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.media>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMediaMediaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMediaMediaId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.media>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.media>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.media>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.media>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMediaMediaIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesMutationKey() {
  return ['messages', '/messages', 'POST'] as const
}

export function getPostMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.post>[0]
      options?: Parameters<typeof client.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.messages.post>[0]
          options?: Parameters<typeof client.messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMessagesMessageIDMutationKey() {
  return ['messages', '/messages/{MessageID}', 'PUT'] as const
}

export function getPutMessagesMessageIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMessagesMessageIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMessagesMessageID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messages>['put']>[0]
          options?: Parameters<ReturnType<typeof client.messages>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMessagesMessageIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetricsQueryKey(options?: Parameters<typeof client.metrics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics', keyArgs] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsAccountTwoStepMutationKey() {
  return ['settings', '/settings/account/two-step', 'POST'] as const
}

export function getPostSettingsAccountTwoStepMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.account)['two-step']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.account)['two-step']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings.account)['two-step']['post']>[0]
      options?: Parameters<(typeof client.settings.account)['two-step']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsAccountTwoStepMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.account['two-step'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsAccountTwoStep<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.account)['two-step']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.settings.account)['two-step']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.settings.account)['two-step']['post']>[0]
          options?: Parameters<(typeof client.settings.account)['two-step']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsAccountTwoStepMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSettingsAccountTwoStepMutationKey() {
  return ['settings', '/settings/account/two-step', 'DELETE'] as const
}

export function getDeleteSettingsAccountTwoStepMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.account)['two-step']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.account)['two-step']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.settings.account)['two-step']['delete']>[0]
      options?: Parameters<(typeof client.settings.account)['two-step']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsAccountTwoStepMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.account['two-step'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsAccountTwoStep<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.account)['two-step']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.settings.account)['two-step']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.settings.account)['two-step']['delete']>[0]
          options?: Parameters<(typeof client.settings.account)['two-step']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSettingsAccountTwoStepMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsApplicationQueryKey() {
  return ['settings', '/settings/application'] as const
}

export function getSettingsApplicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.application.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.application.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.application.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.application.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsApplicationQueryKey>
  >({
    queryKey: getSettingsApplicationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.application.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsApplication<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.application.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.application.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.application.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsApplication<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.application.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.application.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.application.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSettingsApplicationMutationKey() {
  return ['settings', '/settings/application', 'DELETE'] as const
}

export function getDeleteSettingsApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.application.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.application.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.settings.application.delete>[0]
      options?: Parameters<typeof client.settings.application.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.application.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.application.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.application.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.settings.application.delete>[0]
          options?: Parameters<typeof client.settings.application.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSettingsApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSettingsApplicationMutationKey() {
  return ['settings', '/settings/application', 'PATCH'] as const
}

export function getPatchSettingsApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.application.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.application.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.application.patch>[0]
      options?: Parameters<typeof client.settings.application.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.application.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSettingsApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.application.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.application.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.application.patch>[0]
          options?: Parameters<typeof client.settings.application.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSettingsApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsApplicationMediaProvidersQueryKey() {
  return ['settings', '/settings/application/media/providers'] as const
}

export function getSettingsApplicationMediaProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.application.media.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.application.media.providers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.settings.application.media.providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.application.media.providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsApplicationMediaProvidersQueryKey>
  >({
    queryKey: getSettingsApplicationMediaProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.application.media.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsApplicationMediaProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.application.media.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.application.media.providers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.application.media.providers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsApplicationMediaProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.application.media.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsApplicationMediaProvidersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsApplicationMediaProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.application.media.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.application.media.providers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.application.media.providers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsApplicationMediaProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.application.media.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsApplicationMediaProvidersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsApplicationMediaProvidersMutationKey() {
  return ['settings', '/settings/application/media/providers', 'POST'] as const
}

export function getPostSettingsApplicationMediaProvidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.application.media.providers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.application.media.providers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.application.media.providers.post>[0]
      options?: Parameters<typeof client.settings.application.media.providers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsApplicationMediaProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.application.media.providers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsApplicationMediaProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.application.media.providers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.application.media.providers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.application.media.providers.post>[0]
          options?: Parameters<typeof client.settings.application.media.providers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsApplicationMediaProvidersMutationOptions<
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

export function getDeleteSettingsApplicationMediaProvidersProviderNameMutationKey() {
  return ['settings', '/settings/application/media/providers/{ProviderName}', 'DELETE'] as const
}

export function getDeleteSettingsApplicationMediaProvidersProviderNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.application.media.providers>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.application.media.providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.application.media.providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.settings.application.media.providers>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.settings.application.media.providers>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsApplicationMediaProvidersProviderNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.application.media
        .providers(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsApplicationMediaProvidersProviderName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.application.media.providers>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.application.media.providers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.settings.application.media.providers>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.settings.application.media.providers>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.settings.application.media.providers>['delete']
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
  const mutationDefaults = getDeleteSettingsApplicationMediaProvidersProviderNameMutationOptions<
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

export function getPostSettingsBackupMutationKey() {
  return ['settings', '/settings/backup', 'POST'] as const
}

export function getPostSettingsBackupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.backup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.backup.post>[0]
      options?: Parameters<typeof client.settings.backup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.backup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsBackup<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.backup.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.backup.post>[0]
          options?: Parameters<typeof client.settings.backup.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsBackupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsBusinessProfileQueryKey() {
  return ['settings', '/settings/business/profile'] as const
}

export function getSettingsBusinessProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.business.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.business.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.business.profile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.business.profile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsBusinessProfileQueryKey>
  >({
    queryKey: getSettingsBusinessProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.business.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsBusinessProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.business.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.business.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.business.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsBusinessProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.business.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsBusinessProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsBusinessProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.business.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.business.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.business.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsBusinessProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.business.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsBusinessProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsBusinessProfileMutationKey() {
  return ['settings', '/settings/business/profile', 'POST'] as const
}

export function getPostSettingsBusinessProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.business.profile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.business.profile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.business.profile.post>[0]
      options?: Parameters<typeof client.settings.business.profile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsBusinessProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.business.profile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsBusinessProfile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.settings.business.profile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.business.profile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.business.profile.post>[0]
          options?: Parameters<typeof client.settings.business.profile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsBusinessProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsProfileAboutQueryKey() {
  return ['settings', '/settings/profile/about'] as const
}

export function getSettingsProfileAboutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.profile.about.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.about.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.profile.about.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.profile.about.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsProfileAboutQueryKey>
  >({
    queryKey: getSettingsProfileAboutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.profile.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsProfileAbout<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.profile.about.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.profile.about.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsProfileAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.profile.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsProfileAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsProfileAbout<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.profile.about.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.profile.about.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsProfileAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.profile.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsProfileAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchSettingsProfileAboutMutationKey() {
  return ['settings', '/settings/profile/about', 'PATCH'] as const
}

export function getPatchSettingsProfileAboutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.about.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.profile.about.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.profile.about.patch>[0]
      options?: Parameters<typeof client.settings.profile.about.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsProfileAboutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.profile.about.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSettingsProfileAbout<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.about.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.profile.about.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.profile.about.patch>[0]
          options?: Parameters<typeof client.settings.profile.about.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSettingsProfileAboutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsProfilePhotoQueryKey(
  options?: Parameters<typeof client.settings.profile.photo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/profile/photo', keyArgs] as const
}

export function getSettingsProfilePhotoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.profile.photo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.photo.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.profile.photo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.profile.photo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsProfilePhotoQueryKey>
  >({
    queryKey: getSettingsProfilePhotoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.profile.photo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsProfilePhoto<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.profile.photo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.photo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.profile.photo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsProfilePhotoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.profile.photo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsProfilePhotoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsProfilePhoto<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.profile.photo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.photo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.profile.photo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsProfilePhotoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.profile.photo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsProfilePhotoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsProfilePhotoMutationKey() {
  return ['settings', '/settings/profile/photo', 'POST'] as const
}

export function getPostSettingsProfilePhotoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.photo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.profile.photo.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.settings.profile.photo.post>[0]
      options?: Parameters<typeof client.settings.profile.photo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsProfilePhotoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.profile.photo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsProfilePhoto<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.photo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.profile.photo.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.settings.profile.photo.post>[0]
          options?: Parameters<typeof client.settings.profile.photo.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsProfilePhotoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSettingsProfilePhotoMutationKey() {
  return ['settings', '/settings/profile/photo', 'DELETE'] as const
}

export function getDeleteSettingsProfilePhotoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.photo.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.profile.photo.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.settings.profile.photo.delete>[0]
      options?: Parameters<typeof client.settings.profile.photo.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsProfilePhotoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.profile.photo.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsProfilePhoto<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.profile.photo.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.profile.photo.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.settings.profile.photo.delete>[0]
          options?: Parameters<typeof client.settings.profile.photo.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSettingsProfilePhotoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsRestoreMutationKey() {
  return ['settings', '/settings/restore', 'POST'] as const
}

export function getPostSettingsRestoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.restore.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.restore.post>[0]
      options?: Parameters<typeof client.settings.restore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsRestore<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.restore.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.restore.post>[0]
          options?: Parameters<typeof client.settings.restore.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsRestoreMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatsAppQueryKey(options?: Parameters<typeof client.stats.app.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/app', keyArgs] as const
}

export function getStatsAppQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.app.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.app.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.app.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsAppQueryKey>
  >({
    queryKey: getStatsAppQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.app.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsApp<
  TData = Extract<Awaited<ReturnType<typeof client.stats.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.app.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsAppQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsApp<
  TData = Extract<Awaited<ReturnType<typeof client.stats.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.app.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsAppQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsDbQueryKey(options?: Parameters<typeof client.stats.db.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/db', keyArgs] as const
}

export function getStatsDbQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.db.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.db.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.db.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsDbQueryKey>
  >({
    queryKey: getStatsDbQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.db.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsDb<
  TData = Extract<Awaited<ReturnType<typeof client.stats.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.db.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.db.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.db.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsDbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsDb<
  TData = Extract<Awaited<ReturnType<typeof client.stats.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.db.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.db.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsDbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.db.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsDbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSupportQueryKey() {
  return ['support', '/support'] as const
}

export function getSupportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.support.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.support.get>>['error'], null>,
>(options?: Parameters<typeof client.support.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.support.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSupportQueryKey>
  >({
    queryKey: getSupportQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.support.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSupport<
  TData = Extract<Awaited<ReturnType<typeof client.support.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.support.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.support.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSupportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.support.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSupportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSupport<
  TData = Extract<Awaited<ReturnType<typeof client.support.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.support.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.support.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSupportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.support.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSupportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersLoginMutationKey() {
  return ['users', '/users/login', 'POST'] as const
}

export function getPostUsersLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.login.post>[0]
      options?: Parameters<typeof client.users.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.users.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.login.post>[0]
          options?: Parameters<typeof client.users.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersLogoutMutationKey() {
  return ['users', '/users/logout', 'POST'] as const
}

export function getPostUsersLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.logout.post>[0]
      options?: Parameters<typeof client.users.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.users.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.users.logout.post>[0]
          options?: Parameters<typeof client.users.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserUsernameQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{UserUsername}', params] as const
}

export function getUsersUserUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserUsernameQueryKey>
  >({
    queryKey: getUsersUserUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersUserUsernameMutationKey() {
  return ['users', '/users/{UserUsername}', 'PUT'] as const
}

export function getPutUsersUserUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserUsernameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserUsernameMutationKey() {
  return ['users', '/users/{UserUsername}', 'DELETE'] as const
}

export function getDeleteUsersUserUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserUsernameMutationOptions<TError, TOnMutateResult>(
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
