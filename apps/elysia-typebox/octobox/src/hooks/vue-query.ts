import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.notifications)['delete_selected.json']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.api.notifications)['delete_selected.json']['delete']
            >[0]
            options?: Parameters<
              (typeof client.api.notifications)['delete_selected.json']['delete']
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

export function getApiNotificationsJsonQueryOptions(
  options?: Parameters<(typeof client.api)['notifications.json']['get']>[0],
) {
  return {
    queryKey: getApiNotificationsJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['notifications.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['notifications.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNotificationsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['notifications.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNotificationsJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['notifications.json'].get({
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

export function getApiNotificationsLookupJsonQueryKey(
  options?: Parameters<(typeof client.api.notifications)['lookup.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/notifications/lookup.json', keyArgs] as const
}

export function getApiNotificationsLookupJsonQueryOptions(
  options?: Parameters<(typeof client.api.notifications)['lookup.json']['get']>[0],
) {
  return {
    queryKey: getApiNotificationsLookupJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.notifications['lookup.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.notifications)['lookup.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNotificationsLookupJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.notifications)['lookup.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNotificationsLookupJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.notifications['lookup.json'].get({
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

export function getApiNotificationsMarkReadSelectedJsonQueryKey(
  options?: Parameters<(typeof client.api.notifications)['mark_read_selected.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/notifications/mark_read_selected.json', keyArgs] as const
}

export function getApiNotificationsMarkReadSelectedJsonQueryOptions(
  options?: Parameters<(typeof client.api.notifications)['mark_read_selected.json']['get']>[0],
) {
  return {
    queryKey: getApiNotificationsMarkReadSelectedJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.notifications['mark_read_selected.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.notifications)['mark_read_selected.json']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNotificationsMarkReadSelectedJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiNotificationsMarkReadSelectedJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.notifications['mark_read_selected.json'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.notifications>[0]>) {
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
        .notifications(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.notifications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.notifications>['star.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.notifications>['star.json']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.notifications>['star.json']['post']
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiNotificationsSyncingJsonQueryOptions(
  options?: Parameters<(typeof client.api.notifications)['syncing.json']['get']>[0],
) {
  return {
    queryKey: getApiNotificationsSyncingJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.notifications['syncing.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.notifications)['syncing.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNotificationsSyncingJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiNotificationsSyncingJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.notifications['syncing.json'].get({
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

export function getApiNotificationsUnreadCountJsonQueryKey() {
  return ['api', '/api/notifications/unread_count.json'] as const
}

export function getApiNotificationsUnreadCountJsonQueryOptions(
  options?: Parameters<(typeof client.api.notifications)['unread_count.json']['get']>[0],
) {
  return {
    queryKey: getApiNotificationsUnreadCountJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.notifications['unread_count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.notifications)['unread_count.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNotificationsUnreadCountJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiNotificationsUnreadCountJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.notifications['unread_count.json'].get({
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

export function getApiPinnedSearchesJsonQueryKey() {
  return ['api', '/api/pinned_searches.json'] as const
}

export function getApiPinnedSearchesJsonQueryOptions(
  options?: Parameters<(typeof client.api)['pinned_searches.json']['get']>[0],
) {
  return {
    queryKey: getApiPinnedSearchesJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['pinned_searches.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['pinned_searches.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPinnedSearchesJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['pinned_searches.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPinnedSearchesJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['pinned_searches.json'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiUsersProfileJsonQueryOptions(
  options?: Parameters<(typeof client.api.users)['profile.json']['get']>[0],
) {
  return {
    queryKey: getApiUsersProfileJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.users['profile.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.users)['profile.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUsersProfileJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.users)['profile.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUsersProfileJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.users['profile.json'].get({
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
