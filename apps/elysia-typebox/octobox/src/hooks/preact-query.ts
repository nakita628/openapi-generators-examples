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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiNotificationsArchiveSelectedJsonMutationKey() {
  return ['api', '/api/notifications/archive_selected.json', 'POST'] as const
}

export function getPostApiNotificationsArchiveSelectedJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.notifications)['archive_selected.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.notifications)['archive_selected.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.notifications)['archive_selected.json']['post']>[0]
      options?: Parameters<(typeof client.api.notifications)['archive_selected.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNotificationsArchiveSelectedJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications['archive_selected.json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiNotificationsArchiveSelectedJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.notifications)['archive_selected.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['archive_selected.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.notifications)['archive_selected.json']['post']>[0]
          options?: Parameters<
            (typeof client.api.notifications)['archive_selected.json']['post']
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
  const mutationDefaults = getPostApiNotificationsArchiveSelectedJsonMutationOptions<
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

export function getDeleteApiNotificationsDeleteSelectedJsonMutationKey() {
  return ['api', '/api/notifications/delete_selected.json', 'DELETE'] as const
}

export function getDeleteApiNotificationsDeleteSelectedJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.notifications)['delete_selected.json']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.notifications)['delete_selected.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.notifications)['delete_selected.json']['delete']>[0]
      options?: Parameters<(typeof client.api.notifications)['delete_selected.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiNotificationsDeleteSelectedJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications['delete_selected.json'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiNotificationsDeleteSelectedJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.notifications)['delete_selected.json']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['delete_selected.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.notifications)['delete_selected.json']['delete']>[0]
          options?: Parameters<
            (typeof client.api.notifications)['delete_selected.json']['delete']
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
  const mutationDefaults = getDeleteApiNotificationsDeleteSelectedJsonMutationOptions<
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

export function getApiNotificationsJsonQueryKey(
  options?: Parameters<(typeof client.api)['notifications.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/notifications.json', keyArgs] as const
}

export function getApiNotificationsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['notifications.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNotificationsJsonQueryKey>
  >({
    queryKey: getApiNotificationsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['notifications.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiNotificationsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['notifications.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiNotificationsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiNotificationsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['notifications.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiNotificationsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiNotificationsLookupJsonQueryKey(
  options?: Parameters<(typeof client.api.notifications)['lookup.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/notifications/lookup.json', keyArgs] as const
}

export function getApiNotificationsLookupJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.notifications)['lookup.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNotificationsLookupJsonQueryKey>
  >({
    queryKey: getApiNotificationsLookupJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.notifications['lookup.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiNotificationsLookupJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsLookupJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.notifications)['lookup.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiNotificationsLookupJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiNotificationsLookupJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsLookupJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.notifications)['lookup.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiNotificationsLookupJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiNotificationsMarkReadSelectedJsonQueryKey(
  options?: Parameters<(typeof client.api.notifications)['mark_read_selected.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/notifications/mark_read_selected.json', keyArgs] as const
}

export function getApiNotificationsMarkReadSelectedJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.notifications)['mark_read_selected.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNotificationsMarkReadSelectedJsonQueryKey>
  >({
    queryKey: getApiNotificationsMarkReadSelectedJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.notifications['mark_read_selected.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiNotificationsMarkReadSelectedJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsMarkReadSelectedJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.notifications)['mark_read_selected.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiNotificationsMarkReadSelectedJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiNotificationsMarkReadSelectedJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsMarkReadSelectedJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.notifications)['mark_read_selected.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiNotificationsMarkReadSelectedJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiNotificationsMuteSelectedJsonMutationKey() {
  return ['api', '/api/notifications/mute_selected.json', 'POST'] as const
}

export function getPostApiNotificationsMuteSelectedJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['mute_selected.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.notifications)['mute_selected.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.notifications)['mute_selected.json']['post']>[0]
      options?: Parameters<(typeof client.api.notifications)['mute_selected.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNotificationsMuteSelectedJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications['mute_selected.json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiNotificationsMuteSelectedJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['mute_selected.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['mute_selected.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.notifications)['mute_selected.json']['post']>[0]
          options?: Parameters<(typeof client.api.notifications)['mute_selected.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiNotificationsMuteSelectedJsonMutationOptions<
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

export function getPostApiNotificationsIdStarJsonMutationKey() {
  return ['api', '/api/notifications/{id}/star.json', 'POST'] as const
}

export function getPostApiNotificationsIdStarJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['star.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.notifications>['star.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.notifications>['star.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.notifications>['star.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNotificationsIdStarJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .notifications(params)
        ['star.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiNotificationsIdStarJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['star.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.notifications>['star.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.notifications>['star.json']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.notifications>['star.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiNotificationsIdStarJsonMutationOptions<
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

export function getPostApiNotificationsSyncJsonMutationKey() {
  return ['api', '/api/notifications/sync.json', 'POST'] as const
}

export function getPostApiNotificationsSyncJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['sync.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.notifications)['sync.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.notifications)['sync.json']['post']>[0]
      options?: Parameters<(typeof client.api.notifications)['sync.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiNotificationsSyncJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.notifications['sync.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiNotificationsSyncJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['sync.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['sync.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.notifications)['sync.json']['post']>[0]
          options?: Parameters<(typeof client.api.notifications)['sync.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiNotificationsSyncJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiNotificationsSyncingJsonQueryKey() {
  return ['api', '/api/notifications/syncing.json'] as const
}

export function getApiNotificationsSyncingJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.notifications)['syncing.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNotificationsSyncingJsonQueryKey>
  >({
    queryKey: getApiNotificationsSyncingJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.notifications['syncing.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiNotificationsSyncingJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsSyncingJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.notifications)['syncing.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiNotificationsSyncingJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiNotificationsSyncingJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsSyncingJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.notifications)['syncing.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiNotificationsSyncingJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiNotificationsUnreadCountJsonQueryKey() {
  return ['api', '/api/notifications/unread_count.json'] as const
}

export function getApiNotificationsUnreadCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.notifications)['unread_count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiNotificationsUnreadCountJsonQueryKey>
  >({
    queryKey: getApiNotificationsUnreadCountJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.notifications['unread_count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiNotificationsUnreadCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsUnreadCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.notifications)['unread_count.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiNotificationsUnreadCountJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiNotificationsUnreadCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiNotificationsUnreadCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.notifications)['unread_count.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiNotificationsUnreadCountJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPinnedSearchesJsonQueryKey() {
  return ['api', '/api/pinned_searches.json'] as const
}

export function getApiPinnedSearchesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['pinned_searches.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPinnedSearchesJsonQueryKey>
  >({
    queryKey: getApiPinnedSearchesJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['pinned_searches.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPinnedSearchesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPinnedSearchesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['pinned_searches.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPinnedSearchesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPinnedSearchesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPinnedSearchesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['pinned_searches.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPinnedSearchesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiPinnedSearchesJsonMutationKey() {
  return ['api', '/api/pinned_searches.json', 'POST'] as const
}

export function getPostApiPinnedSearchesJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['pinned_searches.json']['post']>[0]
      options?: Parameters<(typeof client.api)['pinned_searches.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPinnedSearchesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['pinned_searches.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPinnedSearchesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['pinned_searches.json']['post']>[0]
          options?: Parameters<(typeof client.api)['pinned_searches.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPinnedSearchesJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUsersProfileJsonQueryKey() {
  return ['api', '/api/users/profile.json'] as const
}

export function getApiUsersProfileJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.users)['profile.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersProfileJsonQueryKey>
  >({
    queryKey: getApiUsersProfileJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users['profile.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersProfileJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersProfileJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.users)['profile.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersProfileJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersProfileJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersProfileJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.users)['profile.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersProfileJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
