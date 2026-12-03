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

export function getEventsKey() {
  return ['events'] as const
}

export function getLinkKey() {
  return ['link'] as const
}

export function getPropertiesKey() {
  return ['properties'] as const
}

export function getSegmentsKey() {
  return ['segments'] as const
}

export function getTrackKey() {
  return ['track'] as const
}

export function getTrackingKey() {
  return ['tracking'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getValidateKey() {
  return ['validate'] as const
}

export function getDeleteAccountsMutationKey() {
  return ['accounts', '/accounts', 'DELETE'] as const
}

export function getDeleteAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.delete>[0]
      options?: Parameters<typeof client.accounts.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.delete>[0]
          options?: Parameters<typeof client.accounts.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountsUpsertMutationKey() {
  return ['accounts', '/accounts/upsert', 'POST'] as const
}

export function getPostAccountsUpsertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.upsert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.upsert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.upsert.post>[0]
      options?: Parameters<typeof client.accounts.upsert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.upsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsUpsert<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.upsert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.upsert.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.upsert.post>[0]
          options?: Parameters<typeof client.accounts.upsert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsUpsertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountsUsersAddMutationKey() {
  return ['accounts', '/accounts/users/add', 'POST'] as const
}

export function getPostAccountsUsersAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.users.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.users.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.users.add.post>[0]
      options?: Parameters<typeof client.accounts.users.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsUsersAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.users.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsUsersAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.users.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounts.users.add.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.users.add.post>[0]
          options?: Parameters<typeof client.accounts.users.add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsUsersAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountsUsersRemoveMutationKey() {
  return ['accounts', '/accounts/users/remove', 'POST'] as const
}

export function getPostAccountsUsersRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.users.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.users.remove.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.users.remove.post>[0]
      options?: Parameters<typeof client.accounts.users.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsUsersRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.users.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsUsersRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.users.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounts.users.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.users.remove.post>[0]
          options?: Parameters<typeof client.accounts.users.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsUsersRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsQueryKey() {
  return ['events', '/events'] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEventsMutationKey() {
  return ['events', '/events', 'POST'] as const
}

export function getPostEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.post>[0]
      options?: Parameters<typeof client.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.post>[0]
          options?: Parameters<typeof client.events.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLinkMutationKey() {
  return ['link', '/link', 'POST'] as const
}

export function getPostLinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.link.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.link.post>[0]
      options?: Parameters<typeof client.link.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLink<
  TError = Exclude<Awaited<ReturnType<typeof client.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.link.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.link.post>[0]
          options?: Parameters<typeof client.link.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLinkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPropertiesAccountsQueryKey() {
  return ['properties', '/properties/accounts'] as const
}

export function getPropertiesAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.properties.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.properties.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.properties.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPropertiesAccountsQueryKey>
  >({
    queryKey: getPropertiesAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.properties.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePropertiesAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.properties.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.properties.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.properties.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPropertiesAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePropertiesAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.properties.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.properties.accounts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.properties.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPropertiesAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPropertiesUsersQueryKey() {
  return ['properties', '/properties/users'] as const
}

export function getPropertiesUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.properties.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.users.get>>['error'], null>,
>(options?: Parameters<typeof client.properties.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.properties.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPropertiesUsersQueryKey>
  >({
    queryKey: getPropertiesUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.properties.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePropertiesUsers<
  TData = Extract<Awaited<ReturnType<typeof client.properties.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.properties.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.properties.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPropertiesUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePropertiesUsers<
  TData = Extract<Awaited<ReturnType<typeof client.properties.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.properties.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.properties.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPropertiesUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.properties.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPropertiesUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSegmentsAccountsQueryKey() {
  return ['segments', '/segments/accounts'] as const
}

export function getSegmentsAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.segments.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.segments.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.segments.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsAccountsQueryKey>
  >({
    queryKey: getSegmentsAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.segments.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSegmentsAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.segments.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegmentsAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.segments.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSegmentsUsersQueryKey() {
  return ['segments', '/segments/users'] as const
}

export function getSegmentsUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.segments.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.users.get>>['error'], null>,
>(options?: Parameters<typeof client.segments.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.segments.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSegmentsUsersQueryKey>
  >({
    queryKey: getSegmentsUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.segments.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSegmentsUsers<
  TData = Extract<Awaited<ReturnType<typeof client.segments.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSegmentsUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSegmentsUsers<
  TData = Extract<Awaited<ReturnType<typeof client.segments.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.segments.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSegmentsUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSegmentsUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTrackMutationKey() {
  return ['track', '/track', 'POST'] as const
}

export function getPostTrackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.track.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.track.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.track.post>[0]
      options?: Parameters<typeof client.track.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.track.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrack<
  TError = Exclude<Awaited<ReturnType<typeof client.track.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.track.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.track.post>[0]
          options?: Parameters<typeof client.track.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTrackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrackingSnippetQueryKey(
  options: Parameters<typeof client.tracking.snippet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracking', '/tracking/snippet', keyArgs] as const
}

export function getTrackingSnippetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tracking.snippet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking.snippet.get>>['error'], null>,
>(options: Parameters<typeof client.tracking.snippet.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tracking.snippet.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingSnippetQueryKey>
  >({
    queryKey: getTrackingSnippetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracking.snippet.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrackingSnippet<
  TData = Extract<Awaited<ReturnType<typeof client.tracking.snippet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking.snippet.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tracking.snippet.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSnippetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tracking.snippet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrackingSnippetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrackingSnippet<
  TData = Extract<Awaited<ReturnType<typeof client.tracking.snippet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracking.snippet.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tracking.snippet.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingSnippetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tracking.snippet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrackingSnippetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersMutationKey() {
  return ['users', '/users', 'DELETE'] as const
}

export function getDeleteUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.delete>[0]
      options?: Parameters<typeof client.users.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.delete>[0]
          options?: Parameters<typeof client.users.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUpsertMutationKey() {
  return ['users', '/users/upsert', 'POST'] as const
}

export function getPostUsersUpsertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.upsert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.upsert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.upsert.post>[0]
      options?: Parameters<typeof client.users.upsert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.upsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUpsert<
  TError = Exclude<Awaited<ReturnType<typeof client.users.upsert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.upsert.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.upsert.post>[0]
          options?: Parameters<typeof client.users.upsert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUpsertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getValidateQueryKey() {
  return ['validate', '/validate'] as const
}

export function getValidateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.validate.get>>['error'], null>,
>(options?: Parameters<typeof client.validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getValidateQueryKey>
  >({
    queryKey: getValidateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.validate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useValidate<
  TData = Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.validate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseValidate<
  TData = Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.validate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
