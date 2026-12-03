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

export function getAttachmentsKey() {
  return ['attachments'] as const
}

export function getBotStorageKey() {
  return ['bot_storage'] as const
}

export function getBotsKey() {
  return ['bots'] as const
}

export function getCallsKey() {
  return ['calls'] as const
}

export function getChannelFoldersKey() {
  return ['channel_folders'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getDefaultStreamsKey() {
  return ['default_streams'] as const
}

export function getDevFetchApiKeyKey() {
  return ['dev_fetch_api_key'] as const
}

export function getDevListUsersKey() {
  return ['dev_list_users'] as const
}

export function getDraftsKey() {
  return ['drafts'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getExportKey() {
  return ['export'] as const
}

export function getFetchApiKeyKey() {
  return ['fetch_api_key'] as const
}

export function getGetStreamIdKey() {
  return ['get_stream_id'] as const
}

export function getInvitesKey() {
  return ['invites'] as const
}

export function getJwtKey() {
  return ['jwt'] as const
}

export function getMarkAllAsReadKey() {
  return ['mark_all_as_read'] as const
}

export function getMarkStreamAsReadKey() {
  return ['mark_stream_as_read'] as const
}

export function getMarkTopicAsReadKey() {
  return ['mark_topic_as_read'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getMobilePushKey() {
  return ['mobile_push'] as const
}

export function getNavigationViewsKey() {
  return ['navigation_views'] as const
}

export function getRealTimeKey() {
  return ['real-time'] as const
}

export function getRealmKey() {
  return ['realm'] as const
}

export function getRegisterKey() {
  return ['register'] as const
}

export function getRegisterClientDeviceKey() {
  return ['register_client_device'] as const
}

export function getRemindersKey() {
  return ['reminders'] as const
}

export function getRemotesKey() {
  return ['remotes'] as const
}

export function getRemoveClientDeviceKey() {
  return ['remove_client_device'] as const
}

export function getRestErrorHandlingKey() {
  return ['rest-error-handling'] as const
}

export function getSavedSnippetsKey() {
  return ['saved_snippets'] as const
}

export function getScheduledMessagesKey() {
  return ['scheduled_messages'] as const
}

export function getServerSettingsKey() {
  return ['server_settings'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getStreamsKey() {
  return ['streams'] as const
}

export function getThumbnailKey() {
  return ['thumbnail'] as const
}

export function getTypingKey() {
  return ['typing'] as const
}

export function getUserGroupsKey() {
  return ['user_groups'] as const
}

export function getUserTopicsKey() {
  return ['user_topics'] as const
}

export function getUserUploadsKey() {
  return ['user_uploads'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getZulipOutgoingWebhookKey() {
  return ['zulip-outgoing-webhook'] as const
}

export function getPostFetchApiKeyMutationKey() {
  return ['fetch_api_key', '/fetch_api_key', 'POST'] as const
}

export function getPostFetchApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fetch_api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fetch_api_key.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fetch_api_key.post>[0]
      options?: Parameters<typeof client.fetch_api_key.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFetchApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fetch_api_key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFetchApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.fetch_api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.fetch_api_key.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.fetch_api_key.post>[0]
          options?: Parameters<typeof client.fetch_api_key.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFetchApiKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJwtFetchApiKeyMutationKey() {
  return ['jwt', '/jwt/fetch_api_key', 'POST'] as const
}

export function getPostJwtFetchApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jwt.fetch_api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jwt.fetch_api_key.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jwt.fetch_api_key.post>[0]
      options?: Parameters<typeof client.jwt.fetch_api_key.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJwtFetchApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jwt.fetch_api_key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJwtFetchApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.jwt.fetch_api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.jwt.fetch_api_key.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.jwt.fetch_api_key.post>[0]
          options?: Parameters<typeof client.jwt.fetch_api_key.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJwtFetchApiKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDevFetchApiKeyMutationKey() {
  return ['dev_fetch_api_key', '/dev_fetch_api_key', 'POST'] as const
}

export function getPostDevFetchApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dev_fetch_api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dev_fetch_api_key.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dev_fetch_api_key.post>[0]
      options?: Parameters<typeof client.dev_fetch_api_key.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevFetchApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dev_fetch_api_key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevFetchApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.dev_fetch_api_key.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dev_fetch_api_key.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dev_fetch_api_key.post>[0]
          options?: Parameters<typeof client.dev_fetch_api_key.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevFetchApiKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDevListUsersQueryKey() {
  return ['dev_list_users', '/dev_list_users'] as const
}

export function getDevListUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dev_list_users.get>>['error'], null>,
>(options?: Parameters<typeof client.dev_list_users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevListUsersQueryKey>
  >({
    queryKey: getDevListUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dev_list_users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDevListUsers<
  TData = Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dev_list_users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevListUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dev_list_users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevListUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevListUsers<
  TData = Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dev_list_users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDevListUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dev_list_users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevListUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsQueryKey(options: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteEventsMutationKey() {
  return ['events', '/events', 'DELETE'] as const
}

export function getDeleteEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.delete>[0]
      options?: Parameters<typeof client.events.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.delete>[0]
          options?: Parameters<typeof client.events.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetStreamIdQueryKey(options: Parameters<typeof client.get_stream_id.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_stream_id', '/get_stream_id', keyArgs] as const
}

export function getGetStreamIdQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_stream_id.get>>['error'], null>,
>(options: Parameters<typeof client.get_stream_id.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetStreamIdQueryKey>
  >({
    queryKey: getGetStreamIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_stream_id.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetStreamId<
  TData = Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_stream_id.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.get_stream_id.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetStreamIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetStreamId<
  TData = Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_stream_id.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.get_stream_id.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetStreamIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMarkAllAsReadMutationKey() {
  return ['mark_all_as_read', '/mark_all_as_read', 'POST'] as const
}

export function getPostMarkAllAsReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mark_all_as_read.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mark_all_as_read.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.mark_all_as_read.post>[0]
      options?: Parameters<typeof client.mark_all_as_read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarkAllAsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mark_all_as_read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarkAllAsRead<
  TError = Exclude<Awaited<ReturnType<typeof client.mark_all_as_read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mark_all_as_read.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.mark_all_as_read.post>[0]
          options?: Parameters<typeof client.mark_all_as_read.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarkAllAsReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarkStreamAsReadMutationKey() {
  return ['mark_stream_as_read', '/mark_stream_as_read', 'POST'] as const
}

export function getPostMarkStreamAsReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mark_stream_as_read.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mark_stream_as_read.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mark_stream_as_read.post>[0]
      options?: Parameters<typeof client.mark_stream_as_read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarkStreamAsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mark_stream_as_read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarkStreamAsRead<
  TError = Exclude<Awaited<ReturnType<typeof client.mark_stream_as_read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mark_stream_as_read.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mark_stream_as_read.post>[0]
          options?: Parameters<typeof client.mark_stream_as_read.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarkStreamAsReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarkTopicAsReadMutationKey() {
  return ['mark_topic_as_read', '/mark_topic_as_read', 'POST'] as const
}

export function getPostMarkTopicAsReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mark_topic_as_read.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mark_topic_as_read.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mark_topic_as_read.post>[0]
      options?: Parameters<typeof client.mark_topic_as_read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarkTopicAsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mark_topic_as_read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarkTopicAsRead<
  TError = Exclude<Awaited<ReturnType<typeof client.mark_topic_as_read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mark_topic_as_read.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mark_topic_as_read.post>[0]
          options?: Parameters<typeof client.mark_topic_as_read.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMarkTopicAsReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAttachmentsQueryKey() {
  return ['attachments', '/attachments'] as const
}

export function getAttachmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options?: Parameters<typeof client.attachments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAttachmentsQueryKey>
  >({
    queryKey: getAttachmentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attachments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAttachmentsAttachmentIdMutationKey() {
  return ['attachments', '/attachments/{attachment_id}', 'DELETE'] as const
}

export function getDeleteAttachmentsAttachmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAttachmentsAttachmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAttachmentsAttachmentIdMutationOptions<TError, TOnMutateResult>(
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

export function getBotStorageQueryKey(options?: Parameters<typeof client.bot_storage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bot_storage', '/bot_storage', keyArgs] as const
}

export function getBotStorageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.get>>['error'], null>,
>(options?: Parameters<typeof client.bot_storage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBotStorageQueryKey>
  >({
    queryKey: getBotStorageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bot_storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBotStorage<
  TData = Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBotStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bot_storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBotStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBotStorage<
  TData = Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBotStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bot_storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBotStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBotStorageMutationKey() {
  return ['bot_storage', '/bot_storage', 'PUT'] as const
}

export function getPutBotStorageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bot_storage.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bot_storage.put>[0]
      options?: Parameters<typeof client.bot_storage.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bot_storage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bot_storage.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bot_storage.put>[0]
          options?: Parameters<typeof client.bot_storage.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotStorageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotStorageMutationKey() {
  return ['bot_storage', '/bot_storage', 'DELETE'] as const
}

export function getDeleteBotStorageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bot_storage.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bot_storage.delete>[0]
      options?: Parameters<typeof client.bot_storage.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bot_storage.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bot_storage.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bot_storage.delete>[0]
          options?: Parameters<typeof client.bot_storage.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotStorageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDraftsQueryKey() {
  return ['drafts', '/drafts'] as const
}

export function getDraftsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drafts.get>>['error'], null>,
>(options?: Parameters<typeof client.drafts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDraftsQueryKey>
  >({
    queryKey: getDraftsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.drafts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDrafts<
  TData = Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drafts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDraftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drafts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDraftsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDrafts<
  TData = Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drafts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDraftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drafts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDraftsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDraftsMutationKey() {
  return ['drafts', '/drafts', 'POST'] as const
}

export function getPostDraftsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.drafts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.drafts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.drafts.post>[0]
      options?: Parameters<typeof client.drafts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDraftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drafts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDrafts<
  TError = Exclude<Awaited<ReturnType<typeof client.drafts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.drafts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.drafts.post>[0]
          options?: Parameters<typeof client.drafts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDraftsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDraftsDraftIdMutationKey() {
  return ['drafts', '/drafts/{draft_id}', 'DELETE'] as const
}

export function getDeleteDraftsDraftIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drafts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.drafts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drafts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.drafts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.drafts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDraftsDraftIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drafts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDraftsDraftId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drafts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.drafts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drafts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.drafts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.drafts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDraftsDraftIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDraftsDraftIdMutationKey() {
  return ['drafts', '/drafts/{draft_id}', 'PATCH'] as const
}

export function getPatchDraftsDraftIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drafts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.drafts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drafts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.drafts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.drafts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDraftsDraftIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drafts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDraftsDraftId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drafts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.drafts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.drafts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.drafts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.drafts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDraftsDraftIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNavigationViewsQueryKey() {
  return ['navigation_views', '/navigation_views'] as const
}

export function getNavigationViewsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.navigation_views.get>>['error'], null>,
>(options?: Parameters<typeof client.navigation_views.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNavigationViewsQueryKey>
  >({
    queryKey: getNavigationViewsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.navigation_views.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNavigationViews<
  TData = Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.navigation_views.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNavigationViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.navigation_views.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNavigationViewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNavigationViews<
  TData = Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.navigation_views.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNavigationViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.navigation_views.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNavigationViewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNavigationViewsMutationKey() {
  return ['navigation_views', '/navigation_views', 'POST'] as const
}

export function getPostNavigationViewsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.navigation_views.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.navigation_views.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.navigation_views.post>[0]
      options?: Parameters<typeof client.navigation_views.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNavigationViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.navigation_views.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNavigationViews<
  TError = Exclude<Awaited<ReturnType<typeof client.navigation_views.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.navigation_views.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.navigation_views.post>[0]
          options?: Parameters<typeof client.navigation_views.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNavigationViewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteNavigationViewsFragmentMutationKey() {
  return ['navigation_views', '/navigation_views/{fragment}', 'DELETE'] as const
}

export function getDeleteNavigationViewsFragmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.navigation_views>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.navigation_views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.navigation_views>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNavigationViewsFragmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.navigation_views(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNavigationViewsFragment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.navigation_views>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.navigation_views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.navigation_views>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNavigationViewsFragmentMutationOptions<TError, TOnMutateResult>(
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

export function getPatchNavigationViewsFragmentMutationKey() {
  return ['navigation_views', '/navigation_views/{fragment}', 'PATCH'] as const
}

export function getPatchNavigationViewsFragmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.navigation_views>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.navigation_views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.navigation_views>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.navigation_views>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.navigation_views>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNavigationViewsFragmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.navigation_views(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNavigationViewsFragment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.navigation_views>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.navigation_views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.navigation_views>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.navigation_views>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.navigation_views>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNavigationViewsFragmentMutationOptions<TError, TOnMutateResult>(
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

export function getSavedSnippetsQueryKey() {
  return ['saved_snippets', '/saved_snippets'] as const
}

export function getSavedSnippetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_snippets.get>>['error'], null>,
>(options?: Parameters<typeof client.saved_snippets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSavedSnippetsQueryKey>
  >({
    queryKey: getSavedSnippetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saved_snippets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSavedSnippets<
  TData = Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_snippets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSavedSnippetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_snippets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSavedSnippetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSavedSnippets<
  TData = Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_snippets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSavedSnippetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_snippets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSavedSnippetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSavedSnippetsMutationKey() {
  return ['saved_snippets', '/saved_snippets', 'POST'] as const
}

export function getPostSavedSnippetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_snippets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saved_snippets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.saved_snippets.post>[0]
      options?: Parameters<typeof client.saved_snippets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSavedSnippetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_snippets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSavedSnippets<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_snippets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.saved_snippets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.saved_snippets.post>[0]
          options?: Parameters<typeof client.saved_snippets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSavedSnippetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSavedSnippetsSavedSnippetIdMutationKey() {
  return ['saved_snippets', '/saved_snippets/{saved_snippet_id}', 'DELETE'] as const
}

export function getDeleteSavedSnippetsSavedSnippetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.saved_snippets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSavedSnippetsSavedSnippetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_snippets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSavedSnippetsSavedSnippetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.saved_snippets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSavedSnippetsSavedSnippetIdMutationOptions<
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

export function getPatchSavedSnippetsSavedSnippetIdMutationKey() {
  return ['saved_snippets', '/saved_snippets/{saved_snippet_id}', 'PATCH'] as const
}

export function getPatchSavedSnippetsSavedSnippetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.saved_snippets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSavedSnippetsSavedSnippetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_snippets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSavedSnippetsSavedSnippetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.saved_snippets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSavedSnippetsSavedSnippetIdMutationOptions<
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

export function getRemindersQueryKey() {
  return ['reminders', '/reminders'] as const
}

export function getRemindersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reminders.get>>['error'], null>,
>(options?: Parameters<typeof client.reminders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRemindersQueryKey>
  >({
    queryKey: getRemindersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reminders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReminders<
  TData = Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reminders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRemindersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reminders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRemindersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReminders<
  TData = Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reminders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRemindersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reminders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRemindersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRemindersMutationKey() {
  return ['reminders', '/reminders', 'POST'] as const
}

export function getPostRemindersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reminders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reminders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reminders.post>[0]
      options?: Parameters<typeof client.reminders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemindersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reminders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReminders<
  TError = Exclude<Awaited<ReturnType<typeof client.reminders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reminders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reminders.post>[0]
          options?: Parameters<typeof client.reminders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRemindersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRemindersReminderIdMutationKey() {
  return ['reminders', '/reminders/{reminder_id}', 'DELETE'] as const
}

export function getDeleteRemindersReminderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reminders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reminders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reminders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reminders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reminders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRemindersReminderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reminders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRemindersReminderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reminders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reminders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reminders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.reminders>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.reminders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRemindersReminderIdMutationOptions<TError, TOnMutateResult>(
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

export function getScheduledMessagesQueryKey() {
  return ['scheduled_messages', '/scheduled_messages'] as const
}

export function getScheduledMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.scheduled_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scheduled_messages.get>>['error'], null>,
>(options?: Parameters<typeof client.scheduled_messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scheduled_messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScheduledMessagesQueryKey>
  >({
    queryKey: getScheduledMessagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scheduled_messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScheduledMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.scheduled_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scheduled_messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scheduled_messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScheduledMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scheduled_messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScheduledMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScheduledMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.scheduled_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scheduled_messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scheduled_messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScheduledMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scheduled_messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScheduledMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostScheduledMessagesMutationKey() {
  return ['scheduled_messages', '/scheduled_messages', 'POST'] as const
}

export function getPostScheduledMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scheduled_messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scheduled_messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scheduled_messages.post>[0]
      options?: Parameters<typeof client.scheduled_messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScheduledMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scheduled_messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScheduledMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.scheduled_messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.scheduled_messages.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.scheduled_messages.post>[0]
          options?: Parameters<typeof client.scheduled_messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScheduledMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteScheduledMessagesScheduledMessageIdMutationKey() {
  return ['scheduled_messages', '/scheduled_messages/{scheduled_message_id}', 'DELETE'] as const
}

export function getDeleteScheduledMessagesScheduledMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scheduled_messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScheduledMessagesScheduledMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scheduled_messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScheduledMessagesScheduledMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scheduled_messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScheduledMessagesScheduledMessageIdMutationOptions<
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

export function getPatchScheduledMessagesScheduledMessageIdMutationKey() {
  return ['scheduled_messages', '/scheduled_messages/{scheduled_message_id}', 'PATCH'] as const
}

export function getPatchScheduledMessagesScheduledMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scheduled_messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchScheduledMessagesScheduledMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scheduled_messages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchScheduledMessagesScheduledMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scheduled_messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchScheduledMessagesScheduledMessageIdMutationOptions<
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

export function getPostDefaultStreamsMutationKey() {
  return ['default_streams', '/default_streams', 'POST'] as const
}

export function getPostDefaultStreamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.default_streams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.default_streams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.default_streams.post>[0]
      options?: Parameters<typeof client.default_streams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDefaultStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.default_streams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDefaultStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.default_streams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.default_streams.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.default_streams.post>[0]
          options?: Parameters<typeof client.default_streams.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDefaultStreamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDefaultStreamsMutationKey() {
  return ['default_streams', '/default_streams', 'DELETE'] as const
}

export function getDeleteDefaultStreamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.default_streams.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.default_streams.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.default_streams.delete>[0]
      options?: Parameters<typeof client.default_streams.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDefaultStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.default_streams.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDefaultStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.default_streams.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.default_streams.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.default_streams.delete>[0]
          options?: Parameters<typeof client.default_streams.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDefaultStreamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesQueryKey(options?: Parameters<typeof client.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages', keyArgs] as const
}

export function getMessagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(options?: Parameters<typeof client.messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesQueryKey>
  >({
    queryKey: getMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMessages<
  TData = Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessages<
  TData = Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getMessagesMessageIdHistoryQueryKey(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/{message_id}/history', params, keyArgs] as const
}

export function getMessagesMessageIdHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesMessageIdHistoryQueryKey>
  >({
    queryKey: getMessagesMessageIdHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesMessageIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagesMessageIdHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagesMessageIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagesMessageIdHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMessagesFlagsMutationKey() {
  return ['messages', '/messages/flags', 'POST'] as const
}

export function getPostMessagesFlagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.flags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.flags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.flags.post>[0]
      options?: Parameters<typeof client.messages.flags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesFlagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.flags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesFlags<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.flags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.messages.flags.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.messages.flags.post>[0]
          options?: Parameters<typeof client.messages.flags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesFlagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesFlagsNarrowMutationKey() {
  return ['messages', '/messages/flags/narrow', 'POST'] as const
}

export function getPostMessagesFlagsNarrowMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.flags.narrow.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.flags.narrow.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.flags.narrow.post>[0]
      options?: Parameters<typeof client.messages.flags.narrow.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesFlagsNarrowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.flags.narrow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesFlagsNarrow<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.flags.narrow.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messages.flags.narrow.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messages.flags.narrow.post>[0]
          options?: Parameters<typeof client.messages.flags.narrow.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesFlagsNarrowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesRenderMutationKey() {
  return ['messages', '/messages/render', 'POST'] as const
}

export function getPostMessagesRenderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.render.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.render.post>[0]
      options?: Parameters<typeof client.messages.render.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesRenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.render.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesRender<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.messages.render.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.messages.render.post>[0]
          options?: Parameters<typeof client.messages.render.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesRenderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesMessageIdReactionsMutationKey() {
  return ['messages', '/messages/{message_id}/reactions', 'POST'] as const
}

export function getPostMessagesMessageIdReactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMessageIdReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesMessageIdReactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesMessageIdReactionsMutationOptions<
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

export function getDeleteMessagesMessageIdReactionsMutationKey() {
  return ['messages', '/messages/{message_id}/reactions', 'DELETE'] as const
}

export function getDeleteMessagesMessageIdReactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagesMessageIdReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).reactions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagesMessageIdReactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMessagesMessageIdReactionsMutationOptions<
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

export function getMessagesMessageIdReadReceiptsQueryKey(
  params: Parameters<typeof client.messages>[0],
) {
  return ['messages', '/messages/{message_id}/read_receipts', params] as const
}

export function getMessagesMessageIdReadReceiptsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['read_receipts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesMessageIdReadReceiptsQueryKey>
  >({
    queryKey: getMessagesMessageIdReadReceiptsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .read_receipts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesMessageIdReadReceipts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdReadReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['read_receipts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagesMessageIdReadReceiptsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagesMessageIdReadReceipts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdReadReceiptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['read_receipts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagesMessageIdReadReceiptsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMessagesMatchesNarrowQueryKey(
  options: Parameters<typeof client.messages.matches_narrow.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/matches_narrow', keyArgs] as const
}

export function getMessagesMatchesNarrowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.matches_narrow.get>>['error'], null>,
>(options: Parameters<typeof client.messages.matches_narrow.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesMatchesNarrowQueryKey>
  >({
    queryKey: getMessagesMatchesNarrowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messages.matches_narrow.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesMatchesNarrow<
  TData = Extract<
    Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.matches_narrow.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMatchesNarrowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.matches_narrow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMessagesMatchesNarrowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessagesMatchesNarrow<
  TData = Extract<
    Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.matches_narrow.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMatchesNarrowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.matches_narrow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMessagesMatchesNarrowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMessagesMessageIdQueryKey(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/{message_id}', params, keyArgs] as const
}

export function getMessagesMessageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesMessageIdQueryKey>
  >({
    queryKey: getMessagesMessageIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMessagesMessageIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMessagesMessageIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMessagesMessageIdMutationKey() {
  return ['messages', '/messages/{message_id}', 'DELETE'] as const
}

export function getDeleteMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.messages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.messages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMessagesMessageIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMessagesMessageIdMutationKey() {
  return ['messages', '/messages/{message_id}', 'PATCH'] as const
}

export function getPatchMessagesMessageIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagesMessageId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messages>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messages>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagesMessageIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesMessageIdReportMutationKey() {
  return ['messages', '/messages/{message_id}/report', 'POST'] as const
}

export function getPostMessagesMessageIdReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['report']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['report']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['report']['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['report']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMessageIdReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesMessageIdReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['report']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['report']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messages>['report']['post']>[0]
          options?: Parameters<ReturnType<typeof client.messages>['report']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesMessageIdReportMutationOptions<TError, TOnMutateResult>(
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

export function getPostUserUploadsMutationKey() {
  return ['user_uploads', '/user_uploads', 'POST'] as const
}

export function getPostUserUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user_uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user_uploads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user_uploads.post>[0]
      options?: Parameters<typeof client.user_uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.user_uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user_uploads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user_uploads.post>[0]
          options?: Parameters<typeof client.user_uploads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getThumbnailStatusRealmIdStrFilenameQueryKey(
  params: Parameters<typeof client.thumbnail.status>[0],
  params2: Parameters<ReturnType<typeof client.thumbnail.status>>[0],
) {
  return ['thumbnail', '/thumbnail/status/{realm_id_str}/{filename}', params, params2] as const
}

export function getThumbnailStatusRealmIdStrFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.thumbnail.status>[0],
  params2: Parameters<ReturnType<typeof client.thumbnail.status>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThumbnailStatusRealmIdStrFilenameQueryKey>
  >({
    queryKey: getThumbnailStatusRealmIdStrFilenameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.thumbnail
        .status(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useThumbnailStatusRealmIdStrFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.thumbnail.status>[0],
  params2: Parameters<ReturnType<typeof client.thumbnail.status>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThumbnailStatusRealmIdStrFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThumbnailStatusRealmIdStrFilenameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThumbnailStatusRealmIdStrFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.thumbnail.status>[0],
  params2: Parameters<ReturnType<typeof client.thumbnail.status>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThumbnailStatusRealmIdStrFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThumbnailStatusRealmIdStrFilenameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserUploadsRealmIdStrFilenameQueryKey(
  params: Parameters<typeof client.user_uploads>[0],
  params2: Parameters<ReturnType<typeof client.user_uploads>>[0],
) {
  return ['user_uploads', '/user_uploads/{realm_id_str}/{filename}', params, params2] as const
}

export function getUserUploadsRealmIdStrFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_uploads>[0],
  params2: Parameters<ReturnType<typeof client.user_uploads>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.user_uploads>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUploadsRealmIdStrFilenameQueryKey>
  >({
    queryKey: getUserUploadsRealmIdStrFilenameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user_uploads(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUploadsRealmIdStrFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_uploads>[0],
  params2: Parameters<ReturnType<typeof client.user_uploads>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUploadsRealmIdStrFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user_uploads>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserUploadsRealmIdStrFilenameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUploadsRealmIdStrFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_uploads>[0],
  params2: Parameters<ReturnType<typeof client.user_uploads>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUploadsRealmIdStrFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user_uploads>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserUploadsRealmIdStrFilenameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getPostUsersUserIdReactivateMutationKey() {
  return ['users', '/users/{user_id}/reactivate', 'POST'] as const
}

export function getPostUsersUserIdReactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdReactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).reactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdReactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdReactivateMutationOptions<TError, TOnMutateResult>(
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

export function getUsersUserIdStatusQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/status', params] as const
}

export function getUsersUserIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdStatusQueryKey>
  >({
    queryKey: getUsersUserIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersUserIdStatusMutationKey() {
  return ['users', '/users/{user_id}/status', 'POST'] as const
}

export function getPostUsersUserIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['status']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['status']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['status']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['status']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdStatusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdOrEmailPresenceQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id_or_email}/presence', params] as const
}

export function getUsersUserIdOrEmailPresenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdOrEmailPresenceQueryKey>
  >({
    queryKey: getUsersUserIdOrEmailPresenceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .presence.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdOrEmailPresence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdOrEmailPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdOrEmailPresenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdOrEmailPresence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdOrEmailPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdOrEmailPresenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getDeleteUsersMeMutationKey() {
  return ['users', '/users/me', 'DELETE'] as const
}

export function getDeleteUsersMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.me.delete>[0]
      options?: Parameters<typeof client.users.me.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.users.me.delete>[0]
          options?: Parameters<typeof client.users.me.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMeApiKeyRegenerateMutationKey() {
  return ['users', '/users/me/api_key/regenerate', 'POST'] as const
}

export function getPostUsersMeApiKeyRegenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.api_key.regenerate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.api_key.regenerate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.users.me.api_key.regenerate.post>[0]
      options?: Parameters<typeof client.users.me.api_key.regenerate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeApiKeyRegenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.api_key.regenerate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeApiKeyRegenerate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.api_key.regenerate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.api_key.regenerate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.users.me.api_key.regenerate.post>[0]
          options?: Parameters<typeof client.users.me.api_key.regenerate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeApiKeyRegenerateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeAlertWordsQueryKey() {
  return ['users', '/users/me/alert_words'] as const
}

export function getUsersMeAlertWordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.alert_words.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.alert_words.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.alert_words.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeAlertWordsQueryKey>
  >({
    queryKey: getUsersMeAlertWordsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.alert_words.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMeAlertWords<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.alert_words.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.alert_words.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeAlertWordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.alert_words.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeAlertWordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMeAlertWords<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.alert_words.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.alert_words.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeAlertWordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.alert_words.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeAlertWordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMeAlertWordsMutationKey() {
  return ['users', '/users/me/alert_words', 'POST'] as const
}

export function getPostUsersMeAlertWordsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.alert_words.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.alert_words.post>[0]
      options?: Parameters<typeof client.users.me.alert_words.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeAlertWordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.alert_words.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeAlertWords<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.alert_words.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.alert_words.post>[0]
          options?: Parameters<typeof client.users.me.alert_words.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeAlertWordsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersMeAlertWordsMutationKey() {
  return ['users', '/users/me/alert_words', 'DELETE'] as const
}

export function getDeleteUsersMeAlertWordsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.alert_words.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.alert_words.delete>[0]
      options?: Parameters<typeof client.users.me.alert_words.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeAlertWordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.alert_words.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMeAlertWords<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.alert_words.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.alert_words.delete>[0]
          options?: Parameters<typeof client.users.me.alert_words.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeAlertWordsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMePresenceMutationKey() {
  return ['users', '/users/me/presence', 'POST'] as const
}

export function getPostUsersMePresenceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.presence.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.presence.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.presence.post>[0]
      options?: Parameters<typeof client.users.me.presence.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMePresenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.presence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMePresence<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.presence.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.presence.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.presence.post>[0]
          options?: Parameters<typeof client.users.me.presence.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMePresenceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersMeProfileDataMutationKey() {
  return ['users', '/users/me/profile_data', 'DELETE'] as const
}

export function getDeleteUsersMeProfileDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.profile_data.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.profile_data.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.profile_data.delete>[0]
      options?: Parameters<typeof client.users.me.profile_data.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeProfileDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.profile_data.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMeProfileData<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.profile_data.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.profile_data.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.profile_data.delete>[0]
          options?: Parameters<typeof client.users.me.profile_data.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeProfileDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersMeProfileDataMutationKey() {
  return ['users', '/users/me/profile_data', 'PATCH'] as const
}

export function getPatchUsersMeProfileDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.profile_data.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.profile_data.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.profile_data.patch>[0]
      options?: Parameters<typeof client.users.me.profile_data.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMeProfileDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.profile_data.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersMeProfileData<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.profile_data.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.profile_data.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.profile_data.patch>[0]
          options?: Parameters<typeof client.users.me.profile_data.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersMeProfileDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMeStatusMutationKey() {
  return ['users', '/users/me/status', 'POST'] as const
}

export function getPostUsersMeStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.status.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.status.post>[0]
      options?: Parameters<typeof client.users.me.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.status.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.status.post>[0]
          options?: Parameters<typeof client.users.me.status.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeStreamIdTopicsQueryKey(
  params: Parameters<typeof client.users.me>[0],
  options?: Parameters<ReturnType<typeof client.users.me>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/{stream_id}/topics', params, keyArgs] as const
}

export function getUsersMeStreamIdTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me>[0],
  options?: Parameters<ReturnType<typeof client.users.me>['topics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeStreamIdTopicsQueryKey>
  >({
    queryKey: getUsersMeStreamIdTopicsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users
        .me(params)
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMeStreamIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeStreamIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.me>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersMeStreamIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersMeStreamIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeStreamIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.me>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersMeStreamIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersMeSubscriptionsQueryKey(
  options?: Parameters<typeof client.users.me.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/subscriptions', keyArgs] as const
}

export function getUsersMeSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeSubscriptionsQueryKey>
  >({
    queryKey: getUsersMeSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMeSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMeSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMeSubscriptionsMutationKey() {
  return ['users', '/users/me/subscriptions', 'POST'] as const
}

export function getPostUsersMeSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.subscriptions.post>[0]
      options?: Parameters<typeof client.users.me.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.subscriptions.post>[0]
          options?: Parameters<typeof client.users.me.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersMeSubscriptionsMutationKey() {
  return ['users', '/users/me/subscriptions', 'DELETE'] as const
}

export function getDeleteUsersMeSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.subscriptions.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.subscriptions.delete>[0]
      options?: Parameters<typeof client.users.me.subscriptions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.subscriptions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMeSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.subscriptions.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.subscriptions.delete>[0]
          options?: Parameters<typeof client.users.me.subscriptions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersMeSubscriptionsMutedTopicsMutationKey() {
  return ['users', '/users/me/subscriptions/muted_topics', 'PATCH'] as const
}

export function getPatchUsersMeSubscriptionsMutedTopicsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.subscriptions.muted_topics.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.subscriptions.muted_topics.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[0]
      options?: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMeSubscriptionsMutedTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.subscriptions.muted_topics.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersMeSubscriptionsMutedTopics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.subscriptions.muted_topics.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.subscriptions.muted_topics.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[0]
          options?: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersMeSubscriptionsMutedTopicsMutationOptions<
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

export function getPostMobilePushTestNotificationMutationKey() {
  return ['mobile_push', '/mobile_push/test_notification', 'POST'] as const
}

export function getPostMobilePushTestNotificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mobile_push.test_notification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.mobile_push.test_notification.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.mobile_push.test_notification.post>[0]
      options?: Parameters<typeof client.mobile_push.test_notification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMobilePushTestNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mobile_push.test_notification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMobilePushTestNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mobile_push.test_notification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mobile_push.test_notification.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mobile_push.test_notification.post>[0]
          options?: Parameters<typeof client.mobile_push.test_notification.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMobilePushTestNotificationMutationOptions<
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

export function getPostMobilePushE2eeTestNotificationMutationKey() {
  return ['mobile_push', '/mobile_push/e2ee/test_notification', 'POST'] as const
}

export function getPostMobilePushE2eeTestNotificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mobile_push.e2ee.test_notification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.mobile_push.e2ee.test_notification.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[0]
      options?: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMobilePushE2eeTestNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mobile_push.e2ee.test_notification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMobilePushE2eeTestNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mobile_push.e2ee.test_notification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mobile_push.e2ee.test_notification.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[0]
          options?: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMobilePushE2eeTestNotificationMutationOptions<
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

export function getPostMobilePushRegisterMutationKey() {
  return ['mobile_push', '/mobile_push/register', 'POST'] as const
}

export function getPostMobilePushRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mobile_push.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mobile_push.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mobile_push.register.post>[0]
      options?: Parameters<typeof client.mobile_push.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMobilePushRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mobile_push.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMobilePushRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.mobile_push.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.mobile_push.register.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.mobile_push.register.post>[0]
          options?: Parameters<typeof client.mobile_push.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMobilePushRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRemotesPushE2eeRegisterMutationKey() {
  return ['remotes', '/remotes/push/e2ee/register', 'POST'] as const
}

export function getPostRemotesPushE2eeRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.remotes.push.e2ee.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.remotes.push.e2ee.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.remotes.push.e2ee.register.post>[0]
      options?: Parameters<typeof client.remotes.push.e2ee.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemotesPushE2eeRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.remotes.push.e2ee.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRemotesPushE2eeRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.remotes.push.e2ee.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.remotes.push.e2ee.register.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.remotes.push.e2ee.register.post>[0]
          options?: Parameters<typeof client.remotes.push.e2ee.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRemotesPushE2eeRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRegisterClientDeviceMutationKey() {
  return ['register_client_device', '/register_client_device', 'POST'] as const
}

export function getPostRegisterClientDeviceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.register_client_device.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.register_client_device.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.register_client_device.post>[0]
      options?: Parameters<typeof client.register_client_device.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterClientDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.register_client_device.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegisterClientDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.register_client_device.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.register_client_device.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.register_client_device.post>[0]
          options?: Parameters<typeof client.register_client_device.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegisterClientDeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRemoveClientDeviceMutationKey() {
  return ['remove_client_device', '/remove_client_device', 'POST'] as const
}

export function getPostRemoveClientDeviceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.remove_client_device.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.remove_client_device.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.remove_client_device.post>[0]
      options?: Parameters<typeof client.remove_client_device.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemoveClientDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.remove_client_device.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRemoveClientDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.remove_client_device.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.remove_client_device.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.remove_client_device.post>[0]
          options?: Parameters<typeof client.remove_client_device.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRemoveClientDeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserTopicsMutationKey() {
  return ['user_topics', '/user_topics', 'POST'] as const
}

export function getPostUserTopicsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user_topics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user_topics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user_topics.post>[0]
      options?: Parameters<typeof client.user_topics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_topics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.user_topics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user_topics.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user_topics.post>[0]
          options?: Parameters<typeof client.user_topics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserTopicsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMeMutedUsersMutedUserIdMutationKey() {
  return ['users', '/users/me/muted_users/{muted_user_id}', 'POST'] as const
}

export function getPostUsersMeMutedUsersMutedUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.me.muted_users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[0]
      options?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeMutedUsersMutedUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.muted_users(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeMutedUsersMutedUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.me.muted_users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[0]
          options?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeMutedUsersMutedUserIdMutationOptions<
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

export function getDeleteUsersMeMutedUsersMutedUserIdMutationKey() {
  return ['users', '/users/me/muted_users/{muted_user_id}', 'DELETE'] as const
}

export function getDeleteUsersMeMutedUsersMutedUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.me.muted_users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeMutedUsersMutedUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.muted_users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMeMutedUsersMutedUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.me.muted_users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeMutedUsersMutedUserIdMutationOptions<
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

export function getPostUsersMeApnsDeviceTokenMutationKey() {
  return ['users', '/users/me/apns_device_token', 'POST'] as const
}

export function getPostUsersMeApnsDeviceTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.apns_device_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.apns_device_token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.apns_device_token.post>[0]
      options?: Parameters<typeof client.users.me.apns_device_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeApnsDeviceTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.apns_device_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeApnsDeviceToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.apns_device_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.apns_device_token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.apns_device_token.post>[0]
          options?: Parameters<typeof client.users.me.apns_device_token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeApnsDeviceTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersMeApnsDeviceTokenMutationKey() {
  return ['users', '/users/me/apns_device_token', 'DELETE'] as const
}

export function getDeleteUsersMeApnsDeviceTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.apns_device_token.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.apns_device_token.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.apns_device_token.delete>[0]
      options?: Parameters<typeof client.users.me.apns_device_token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeApnsDeviceTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.apns_device_token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMeApnsDeviceToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.apns_device_token.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.apns_device_token.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.apns_device_token.delete>[0]
          options?: Parameters<typeof client.users.me.apns_device_token.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeApnsDeviceTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMeAndroidGcmRegIdMutationKey() {
  return ['users', '/users/me/android_gcm_reg_id', 'POST'] as const
}

export function getPostUsersMeAndroidGcmRegIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.android_gcm_reg_id.post>[0]
      options?: Parameters<typeof client.users.me.android_gcm_reg_id.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeAndroidGcmRegIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.android_gcm_reg_id.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeAndroidGcmRegId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.android_gcm_reg_id.post>[0]
          options?: Parameters<typeof client.users.me.android_gcm_reg_id.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeAndroidGcmRegIdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersMeAndroidGcmRegIdMutationKey() {
  return ['users', '/users/me/android_gcm_reg_id', 'DELETE'] as const
}

export function getDeleteUsersMeAndroidGcmRegIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[0]
      options?: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeAndroidGcmRegIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.android_gcm_reg_id.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMeAndroidGcmRegId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[0]
          options?: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeAndroidGcmRegIdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdSubscriptionsStreamIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['subscriptions']>[0],
) {
  return ['users', '/users/{user_id}/subscriptions/{stream_id}', params, params2] as const
}

export function getUsersUserIdSubscriptionsStreamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['subscriptions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdSubscriptionsStreamIdQueryKey>
  >({
    queryKey: getUsersUserIdSubscriptionsStreamIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .subscriptions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdSubscriptionsStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['subscriptions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdSubscriptionsStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdSubscriptionsStreamIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdSubscriptionsStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['subscriptions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdSubscriptionsStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdSubscriptionsStreamIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserIdChannelsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/channels', params] as const
}

export function getUsersUserIdChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['channels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdChannelsQueryKey>
  >({
    queryKey: getUsersUserIdChannelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdChannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdChannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRealmEmojiEmojiNameMutationKey() {
  return ['realm', '/realm/emoji/{emoji_name}', 'POST'] as const
}

export function getPostRealmEmojiEmojiNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.realm.emoji>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.realm.emoji>['post']>[0]
      options?: Parameters<ReturnType<typeof client.realm.emoji>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmEmojiEmojiNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.emoji(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmEmojiEmojiName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.realm.emoji>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.realm.emoji>['post']>[0]
          options?: Parameters<ReturnType<typeof client.realm.emoji>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmEmojiEmojiNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteRealmEmojiEmojiNameMutationKey() {
  return ['realm', '/realm/emoji/{emoji_name}', 'DELETE'] as const
}

export function getDeleteRealmEmojiEmojiNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.realm.emoji>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmEmojiEmojiNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.emoji(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmEmojiEmojiName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.realm.emoji>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmEmojiEmojiNameMutationOptions<TError, TOnMutateResult>(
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

export function getRealmEmojiQueryKey() {
  return ['realm', '/realm/emoji'] as const
}

export function getRealmEmojiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.emoji.get>>['error'], null>,
>(options?: Parameters<typeof client.realm.emoji.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRealmEmojiQueryKey>
  >({
    queryKey: getRealmEmojiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.realm.emoji.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRealmEmoji<
  TData = Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.emoji.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRealmEmojiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.emoji.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRealmEmojiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRealmEmoji<
  TData = Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.emoji.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRealmEmojiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.emoji.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRealmEmojiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRealmPresenceQueryKey() {
  return ['realm', '/realm/presence'] as const
}

export function getRealmPresenceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.presence.get>>['error'], null>,
>(options?: Parameters<typeof client.realm.presence.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRealmPresenceQueryKey>
  >({
    queryKey: getRealmPresenceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.realm.presence.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRealmPresence<
  TData = Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.presence.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRealmPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.presence.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRealmPresenceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRealmPresence<
  TData = Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.presence.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRealmPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.presence.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRealmPresenceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRealmDomainsQueryKey() {
  return ['realm', '/realm/domains'] as const
}

export function getRealmDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.realm.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRealmDomainsQueryKey>
  >({
    queryKey: getRealmDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.realm.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRealmDomains<
  TData = Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRealmDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRealmDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRealmDomains<
  TData = Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRealmDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRealmDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRealmDomainsMutationKey() {
  return ['realm', '/realm/domains', 'POST'] as const
}

export function getPostRealmDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.realm.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.realm.domains.post>[0]
      options?: Parameters<typeof client.realm.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.realm.domains.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.realm.domains.post>[0]
          options?: Parameters<typeof client.realm.domains.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRealmDomainsDomainMutationKey() {
  return ['realm', '/realm/domains/{domain}', 'DELETE'] as const
}

export function getDeleteRealmDomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.realm.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.realm.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmDomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.realm.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.realm.domains>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmDomainsDomainMutationOptions<TError, TOnMutateResult>(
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

export function getPatchRealmDomainsDomainMutationKey() {
  return ['realm', '/realm/domains/{domain}', 'PATCH'] as const
}

export function getPatchRealmDomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.domains>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.realm.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.realm.domains>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.realm.domains>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.realm.domains>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRealmDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.domains(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRealmDomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.domains>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.realm.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.realm.domains>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.realm.domains>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.realm.domains>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRealmDomainsDomainMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmDeactivateMutationKey() {
  return ['realm', '/realm/deactivate', 'POST'] as const
}

export function getPostRealmDeactivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.deactivate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.realm.deactivate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.realm.deactivate.post>[0]
      options?: Parameters<typeof client.realm.deactivate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmDeactivate<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.deactivate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.realm.deactivate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.realm.deactivate.post>[0]
          options?: Parameters<typeof client.realm.deactivate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmDeactivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmProfileFieldsQueryKey() {
  return ['realm', '/realm/profile_fields'] as const
}

export function getRealmProfileFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.realm.profile_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.get>>['error'], null>,
>(options?: Parameters<typeof client.realm.profile_fields.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.realm.profile_fields.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRealmProfileFieldsQueryKey>
  >({
    queryKey: getRealmProfileFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.realm.profile_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRealmProfileFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.realm.profile_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.realm.profile_fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRealmProfileFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.profile_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRealmProfileFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRealmProfileFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.realm.profile_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.realm.profile_fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRealmProfileFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.profile_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRealmProfileFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRealmProfileFieldsMutationKey() {
  return ['realm', '/realm/profile_fields', 'POST'] as const
}

export function getPostRealmProfileFieldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.realm.profile_fields.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.realm.profile_fields.post>[0]
      options?: Parameters<typeof client.realm.profile_fields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmProfileFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.profile_fields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmProfileFields<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.realm.profile_fields.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.realm.profile_fields.post>[0]
          options?: Parameters<typeof client.realm.profile_fields.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmProfileFieldsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRealmProfileFieldsMutationKey() {
  return ['realm', '/realm/profile_fields', 'PATCH'] as const
}

export function getPatchRealmProfileFieldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.realm.profile_fields.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.realm.profile_fields.patch>[0]
      options?: Parameters<typeof client.realm.profile_fields.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRealmProfileFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.profile_fields.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRealmProfileFields<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.realm.profile_fields.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.realm.profile_fields.patch>[0]
          options?: Parameters<typeof client.realm.profile_fields.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRealmProfileFieldsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRealmProfileFieldsFieldIdMutationKey() {
  return ['realm', '/realm/profile_fields/{field_id}', 'DELETE'] as const
}

export function getDeleteRealmProfileFieldsFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.realm.profile_fields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmProfileFieldsFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.profile_fields(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmProfileFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.realm.profile_fields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmProfileFieldsFieldIdMutationOptions<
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

export function getPatchRealmProfileFieldsFieldIdMutationKey() {
  return ['realm', '/realm/profile_fields/{field_id}', 'PATCH'] as const
}

export function getPatchRealmProfileFieldsFieldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.realm.profile_fields>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRealmProfileFieldsFieldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.profile_fields(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRealmProfileFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.realm.profile_fields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRealmProfileFieldsFieldIdMutationOptions<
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

export function getPatchRealmUserSettingsDefaultsMutationKey() {
  return ['realm', '/realm/user_settings_defaults', 'PATCH'] as const
}

export function getPatchRealmUserSettingsDefaultsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.realm.user_settings_defaults.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.realm.user_settings_defaults.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.realm.user_settings_defaults.patch>[0]
      options?: Parameters<typeof client.realm.user_settings_defaults.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRealmUserSettingsDefaultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.user_settings_defaults.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRealmUserSettingsDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.realm.user_settings_defaults.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.realm.user_settings_defaults.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.realm.user_settings_defaults.patch>[0]
          options?: Parameters<typeof client.realm.user_settings_defaults.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRealmUserSettingsDefaultsMutationOptions<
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

export function getPostUsersMeAvatarMutationKey() {
  return ['users', '/users/me/avatar', 'POST'] as const
}

export function getPostUsersMeAvatarMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.avatar.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.avatar.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.avatar.post>[0]
      options?: Parameters<typeof client.users.me.avatar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.avatar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.avatar.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.avatar.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.avatar.post>[0]
          options?: Parameters<typeof client.users.me.avatar.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeAvatarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersMeAvatarMutationKey() {
  return ['users', '/users/me/avatar', 'DELETE'] as const
}

export function getDeleteUsersMeAvatarMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.avatar.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.avatar.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.me.avatar.delete>[0]
      options?: Parameters<typeof client.users.me.avatar.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.avatar.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMeAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.avatar.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.avatar.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.users.me.avatar.delete>[0]
          options?: Parameters<typeof client.users.me.avatar.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeAvatarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMeSubscriptionsPropertiesMutationKey() {
  return ['users', '/users/me/subscriptions/properties', 'POST'] as const
}

export function getPostUsersMeSubscriptionsPropertiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.subscriptions.properties.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.subscriptions.properties.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.subscriptions.properties.post>[0]
      options?: Parameters<typeof client.users.me.subscriptions.properties.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeSubscriptionsPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.subscriptions.properties.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeSubscriptionsProperties<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.subscriptions.properties.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.subscriptions.properties.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.subscriptions.properties.post>[0]
          options?: Parameters<typeof client.users.me.subscriptions.properties.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeSubscriptionsPropertiesMutationOptions<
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

export function getPatchUsersMeSubscriptionsStreamIdMutationKey() {
  return ['users', '/users/me/subscriptions/{stream_id}', 'PATCH'] as const
}

export function getPatchUsersMeSubscriptionsStreamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.me.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.me.subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMeSubscriptionsStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.subscriptions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersMeSubscriptionsStreamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.me.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.me.subscriptions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersMeSubscriptionsStreamIdMutationOptions<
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

export function getUsersEmailQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{email}', params, keyArgs] as const
}

export function getUsersEmailQueryOptions<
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
    ReturnType<typeof getUsersEmailQueryKey>
  >({
    queryKey: getUsersEmailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersEmail<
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
        ReturnType<typeof getUsersEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersEmailQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersEmail<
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
        ReturnType<typeof getUsersEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersEmailQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchUsersEmailMutationKey() {
  return ['users', '/users/{email}', 'PATCH'] as const
}

export function getPatchUsersEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersEmail<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersEmailMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}', params, keyArgs] as const
}

export function getUsersUserIdQueryOptions<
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
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserId<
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
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserId<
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
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{user_id}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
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
      body: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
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
          body: Parameters<ReturnType<typeof client.users>['delete']>[0]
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
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdMutationKey() {
  return ['users', '/users/{user_id}', 'PATCH'] as const
}

export function getPatchUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmLinkifiersQueryKey() {
  return ['realm', '/realm/linkifiers'] as const
}

export function getRealmLinkifiersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.linkifiers.get>>['error'], null>,
>(options?: Parameters<typeof client.realm.linkifiers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRealmLinkifiersQueryKey>
  >({
    queryKey: getRealmLinkifiersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.realm.linkifiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRealmLinkifiers<
  TData = Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.linkifiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRealmLinkifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.linkifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRealmLinkifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRealmLinkifiers<
  TData = Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.realm.linkifiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRealmLinkifiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.realm.linkifiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRealmLinkifiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchRealmLinkifiersMutationKey() {
  return ['realm', '/realm/linkifiers', 'PATCH'] as const
}

export function getPatchRealmLinkifiersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.linkifiers.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.realm.linkifiers.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.realm.linkifiers.patch>[0]
      options?: Parameters<typeof client.realm.linkifiers.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRealmLinkifiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.linkifiers.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRealmLinkifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.linkifiers.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.realm.linkifiers.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.realm.linkifiers.patch>[0]
          options?: Parameters<typeof client.realm.linkifiers.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRealmLinkifiersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRealmFiltersMutationKey() {
  return ['realm', '/realm/filters', 'POST'] as const
}

export function getPostRealmFiltersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.filters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.realm.filters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.realm.filters.post>[0]
      options?: Parameters<typeof client.realm.filters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmFilters<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.filters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.realm.filters.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.realm.filters.post>[0]
          options?: Parameters<typeof client.realm.filters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmFiltersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRealmFiltersFilterIdMutationKey() {
  return ['realm', '/realm/filters/{filter_id}', 'DELETE'] as const
}

export function getDeleteRealmFiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.filters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.realm.filters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.realm.filters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmFiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.filters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmFiltersFilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.filters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.realm.filters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.realm.filters>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmFiltersFilterIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchRealmFiltersFilterIdMutationKey() {
  return ['realm', '/realm/filters/{filter_id}', 'PATCH'] as const
}

export function getPatchRealmFiltersFilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.filters>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.realm.filters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.realm.filters>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.realm.filters>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.realm.filters>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRealmFiltersFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.filters(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRealmFiltersFilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.filters>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.realm.filters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.realm.filters>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.realm.filters>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.realm.filters>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRealmFiltersFilterIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmPlaygroundsMutationKey() {
  return ['realm', '/realm/playgrounds', 'POST'] as const
}

export function getPostRealmPlaygroundsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.playgrounds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.realm.playgrounds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.realm.playgrounds.post>[0]
      options?: Parameters<typeof client.realm.playgrounds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmPlaygroundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.playgrounds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmPlaygrounds<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.playgrounds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.realm.playgrounds.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.realm.playgrounds.post>[0]
          options?: Parameters<typeof client.realm.playgrounds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmPlaygroundsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRealmPlaygroundsPlaygroundIdMutationKey() {
  return ['realm', '/realm/playgrounds/{playground_id}', 'DELETE'] as const
}

export function getDeleteRealmPlaygroundsPlaygroundIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.playgrounds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.realm.playgrounds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.realm.playgrounds>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmPlaygroundsPlaygroundIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.playgrounds(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmPlaygroundsPlaygroundId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.playgrounds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.realm.playgrounds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.realm.playgrounds>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmPlaygroundsPlaygroundIdMutationOptions<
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

export function getDeleteExportRealmExportIdMutationKey() {
  return ['export', '/export/realm/{export_id}', 'DELETE'] as const
}

export function getDeleteExportRealmExportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.realm>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.export.realm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export.realm>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.export.realm>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.export.realm>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExportRealmExportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.export.realm(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExportRealmExportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.realm>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.export.realm>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.export.realm>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.export.realm>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.export.realm>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteExportRealmExportIdMutationOptions<TError, TOnMutateResult>(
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

export function getExportRealmQueryKey() {
  return ['export', '/export/realm'] as const
}

export function getExportRealmQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.get>>['error'], null>,
>(options?: Parameters<typeof client.export.realm.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportRealmQueryKey>
  >({
    queryKey: getExportRealmQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.realm.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportRealm<
  TData = Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExportRealmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.export.realm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportRealmQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportRealm<
  TData = Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExportRealmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.export.realm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportRealmQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostExportRealmMutationKey() {
  return ['export', '/export/realm', 'POST'] as const
}

export function getPostExportRealmMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.export.realm.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.export.realm.post>[0]
      options?: Parameters<typeof client.export.realm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.export.realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportRealm<
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.export.realm.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.export.realm.post>[0]
          options?: Parameters<typeof client.export.realm.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportRealmMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExportRealmConsentsQueryKey() {
  return ['export', '/export/realm/consents'] as const
}

export function getExportRealmConsentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.export.realm.consents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.consents.get>>['error'], null>,
>(options?: Parameters<typeof client.export.realm.consents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.export.realm.consents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportRealmConsentsQueryKey>
  >({
    queryKey: getExportRealmConsentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.realm.consents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportRealmConsents<
  TData = Extract<
    Awaited<ReturnType<typeof client.export.realm.consents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.consents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.export.realm.consents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportRealmConsentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.export.realm.consents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportRealmConsentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportRealmConsents<
  TData = Extract<
    Awaited<ReturnType<typeof client.export.realm.consents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.consents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.export.realm.consents.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportRealmConsentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.export.realm.consents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportRealmConsentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInvitesQueryKey() {
  return ['invites', '/invites'] as const
}

export function getInvitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invites.get>>['error'], null>,
>(options?: Parameters<typeof client.invites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitesQueryKey>
  >({
    queryKey: getInvitesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvites<
  TData = Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvites<
  TData = Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInvitesMutationKey() {
  return ['invites', '/invites', 'POST'] as const
}

export function getPostInvitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invites.post>[0]
      options?: Parameters<typeof client.invites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invites.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invites.post>[0]
          options?: Parameters<typeof client.invites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvitesMultiuseMutationKey() {
  return ['invites', '/invites/multiuse', 'POST'] as const
}

export function getPostInvitesMultiuseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.multiuse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invites.multiuse.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invites.multiuse.post>[0]
      options?: Parameters<typeof client.invites.multiuse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitesMultiuseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invites.multiuse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitesMultiuse<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.multiuse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invites.multiuse.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invites.multiuse.post>[0]
          options?: Parameters<typeof client.invites.multiuse.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitesMultiuseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInvitesInviteIdMutationKey() {
  return ['invites', '/invites/{invite_id}', 'DELETE'] as const
}

export function getDeleteInvitesInviteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.invites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInvitesInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInvitesInviteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invites>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.invites>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInvitesInviteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInvitesMultiuseInviteIdMutationKey() {
  return ['invites', '/invites/multiuse/{invite_id}', 'DELETE'] as const
}

export function getDeleteInvitesMultiuseInviteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invites.multiuse>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invites.multiuse>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invites.multiuse>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInvitesMultiuseInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invites.multiuse(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInvitesMultiuseInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invites.multiuse>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invites.multiuse>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invites.multiuse>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInvitesMultiuseInviteIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostInvitesInviteIdResendMutationKey() {
  return ['invites', '/invites/{invite_id}/resend', 'POST'] as const
}

export function getPostInvitesInviteIdResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invites>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invites>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitesInviteIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invites(params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitesInviteIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invites>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invites>['resend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitesInviteIdResendMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmTestWelcomeBotCustomMessageMutationKey() {
  return ['realm', '/realm/test_welcome_bot_custom_message', 'POST'] as const
}

export function getPostRealmTestWelcomeBotCustomMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.realm.test_welcome_bot_custom_message.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.realm.test_welcome_bot_custom_message.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[0]
      options?: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmTestWelcomeBotCustomMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.realm.test_welcome_bot_custom_message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmTestWelcomeBotCustomMessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.realm.test_welcome_bot_custom_message.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.realm.test_welcome_bot_custom_message.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[0]
          options?: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmTestWelcomeBotCustomMessageMutationOptions<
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

export function getPostRegisterMutationKey() {
  return ['register', '/register', 'POST'] as const
}

export function getPostRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.register.post>[0]
      options?: Parameters<typeof client.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.register.post>[0]
          options?: Parameters<typeof client.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServerSettingsQueryKey() {
  return ['server_settings', '/server_settings'] as const
}

export function getServerSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.server_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerSettingsQueryKey>
  >({
    queryKey: getServerSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServerSettings<
  TData = Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServerSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServerSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServerSettings<
  TData = Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServerSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServerSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchSettingsMutationKey() {
  return ['settings', '/settings', 'PATCH'] as const
}

export function getPatchSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.patch>[0]
      options?: Parameters<typeof client.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.patch>[0]
          options?: Parameters<typeof client.settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStreamsStreamIdMembersQueryKey(params: Parameters<typeof client.streams>[0]) {
  return ['streams', '/streams/{stream_id}/members', params] as const
}

export function getStreamsStreamIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: Parameters<ReturnType<typeof client.streams>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsStreamIdMembersQueryKey>
  >({
    queryKey: getStreamsStreamIdMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .streams(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStreamsStreamIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsStreamIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.streams>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStreamsStreamIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStreamsStreamIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsStreamIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.streams>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStreamsStreamIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStreamsQueryKey(options?: Parameters<typeof client.streams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams', keyArgs] as const
}

export function getStreamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(options?: Parameters<typeof client.streams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsQueryKey>
  >({
    queryKey: getStreamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.streams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStreams<
  TData = Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.streams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStreams<
  TData = Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.streams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStreamsStreamIdQueryKey(params: Parameters<typeof client.streams>[0]) {
  return ['streams', '/streams/{stream_id}', params] as const
}

export function getStreamsStreamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: Parameters<ReturnType<typeof client.streams>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsStreamIdQueryKey>
  >({
    queryKey: getStreamsStreamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .streams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStreamsStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.streams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStreamsStreamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStreamsStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.streams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStreamsStreamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteStreamsStreamIdMutationKey() {
  return ['streams', '/streams/{stream_id}', 'DELETE'] as const
}

export function getDeleteStreamsStreamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.streams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStreamsStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.streams(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStreamsStreamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchStreamsStreamIdMutationKey() {
  return ['streams', '/streams/{stream_id}', 'PATCH'] as const
}

export function getPatchStreamsStreamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.streams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.streams>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.streams>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.streams>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchStreamsStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.streams(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.streams>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.streams>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchStreamsStreamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStreamsStreamIdEmailAddressQueryKey(
  params: Parameters<typeof client.streams>[0],
  options?: Parameters<ReturnType<typeof client.streams>['email_address']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/{stream_id}/email_address', params, keyArgs] as const
}

export function getStreamsStreamIdEmailAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: Parameters<ReturnType<typeof client.streams>['email_address']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsStreamIdEmailAddressQueryKey>
  >({
    queryKey: getStreamsStreamIdEmailAddressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .streams(params)
        .email_address.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStreamsStreamIdEmailAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsStreamIdEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.streams>['email_address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStreamsStreamIdEmailAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStreamsStreamIdEmailAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsStreamIdEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.streams>['email_address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStreamsStreamIdEmailAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostStreamsStreamIdDeleteTopicMutationKey() {
  return ['streams', '/streams/{stream_id}/delete_topic', 'POST'] as const
}

export function getPostStreamsStreamIdDeleteTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['delete_topic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.streams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.streams>['delete_topic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[0]
      options?: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStreamsStreamIdDeleteTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.streams(params).delete_topic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStreamsStreamIdDeleteTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['delete_topic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['delete_topic']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[0]
          options?: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStreamsStreamIdDeleteTopicMutationOptions<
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

export function getPostTypingMutationKey() {
  return ['typing', '/typing', 'POST'] as const
}

export function getPostTypingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.typing.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.typing.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.typing.post>[0]
      options?: Parameters<typeof client.typing.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTypingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.typing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTyping<
  TError = Exclude<Awaited<ReturnType<typeof client.typing.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.typing.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.typing.post>[0]
          options?: Parameters<typeof client.typing.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTypingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesMessageIdTypingMutationKey() {
  return ['messages', '/messages/{message_id}/typing', 'POST'] as const
}

export function getPostMessagesMessageIdTypingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['typing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['typing']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['typing']['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['typing']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMessageIdTypingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).typing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagesMessageIdTyping<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['typing']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['typing']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messages>['typing']['post']>[0]
          options?: Parameters<ReturnType<typeof client.messages>['typing']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesMessageIdTypingMutationOptions<TError, TOnMutateResult>(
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

export function getPostChannelsCreateMutationKey() {
  return ['channels', '/channels/create', 'POST'] as const
}

export function getPostChannelsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.create.post>[0]
      options?: Parameters<typeof client.channels.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channels.create.post>[0]
          options?: Parameters<typeof client.channels.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserGroupsCreateMutationKey() {
  return ['user_groups', '/user_groups/create', 'POST'] as const
}

export function getPostUserGroupsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user_groups.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user_groups.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user_groups.create.post>[0]
      options?: Parameters<typeof client.user_groups.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserGroupsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_groups.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserGroupsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.user_groups.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_groups.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user_groups.create.post>[0]
          options?: Parameters<typeof client.user_groups.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserGroupsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserGroupsUserGroupIdMembersQueryKey(
  params: Parameters<typeof client.user_groups>[0],
  options?: Parameters<ReturnType<typeof client.user_groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_groups', '/user_groups/{user_group_id}/members', params, keyArgs] as const
}

export function getUserGroupsUserGroupIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: Parameters<ReturnType<typeof client.user_groups>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGroupsUserGroupIdMembersQueryKey>
  >({
    queryKey: getUserGroupsUserGroupIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user_groups(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserGroupsUserGroupIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsUserGroupIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_groups>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGroupsUserGroupIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGroupsUserGroupIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsUserGroupIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_groups>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGroupsUserGroupIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserGroupsUserGroupIdMembersMutationKey() {
  return ['user_groups', '/user_groups/{user_group_id}/members', 'POST'] as const
}

export function getPostUserGroupsUserGroupIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserGroupsUserGroupIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_groups(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserGroupsUserGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserGroupsUserGroupIdMembersMutationOptions<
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

export function getPatchUserGroupsUserGroupIdMutationKey() {
  return ['user_groups', '/user_groups/{user_group_id}', 'PATCH'] as const
}

export function getPatchUserGroupsUserGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user_groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.user_groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserGroupsUserGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserGroupsUserGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_groups>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user_groups>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.user_groups>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserGroupsUserGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getUserGroupsQueryKey() {
  return ['user_groups', '/user_groups'] as const
}

export function getUserGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.user_groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserGroupsQueryKey>
  >({
    queryKey: getUserGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserGroups<
  TData = Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserGroups<
  TData = Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserGroupsUserGroupIdSubgroupsQueryKey(
  params: Parameters<typeof client.user_groups>[0],
  options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_groups', '/user_groups/{user_group_id}/subgroups', params, keyArgs] as const
}

export function getUserGroupsUserGroupIdSubgroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGroupsUserGroupIdSubgroupsQueryKey>
  >({
    queryKey: getUserGroupsUserGroupIdSubgroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user_groups(params)
        .subgroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserGroupsUserGroupIdSubgroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsUserGroupIdSubgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGroupsUserGroupIdSubgroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGroupsUserGroupIdSubgroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsUserGroupIdSubgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGroupsUserGroupIdSubgroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserGroupsUserGroupIdSubgroupsMutationKey() {
  return ['user_groups', '/user_groups/{user_group_id}/subgroups', 'POST'] as const
}

export function getPostUserGroupsUserGroupIdSubgroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserGroupsUserGroupIdSubgroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_groups(params).subgroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserGroupsUserGroupIdSubgroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserGroupsUserGroupIdSubgroupsMutationOptions<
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

export function getUserGroupsUserGroupIdMembersUserIdQueryKey(
  params: Parameters<typeof client.user_groups>[0],
  params2: Parameters<ReturnType<typeof client.user_groups>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'user_groups',
    '/user_groups/{user_group_id}/members/{user_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUserGroupsUserGroupIdMembersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  params2: Parameters<ReturnType<typeof client.user_groups>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGroupsUserGroupIdMembersUserIdQueryKey>
  >({
    queryKey: getUserGroupsUserGroupIdMembersUserIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user_groups(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserGroupsUserGroupIdMembersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  params2: Parameters<ReturnType<typeof client.user_groups>['members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsUserGroupIdMembersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGroupsUserGroupIdMembersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGroupsUserGroupIdMembersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  params2: Parameters<ReturnType<typeof client.user_groups>['members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsUserGroupIdMembersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGroupsUserGroupIdMembersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserGroupsUserGroupIdDeactivateMutationKey() {
  return ['user_groups', '/user_groups/{user_group_id}/deactivate', 'POST'] as const
}

export function getPostUserGroupsUserGroupIdDeactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_groups>['deactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserGroupsUserGroupIdDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_groups(params).deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserGroupsUserGroupIdDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user_groups>['deactivate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserGroupsUserGroupIdDeactivateMutationOptions<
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

export function getPostChannelFoldersCreateMutationKey() {
  return ['channel_folders', '/channel_folders/create', 'POST'] as const
}

export function getPostChannelFoldersCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel_folders.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel_folders.create.post>[0]
      options?: Parameters<typeof client.channel_folders.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelFoldersCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel_folders.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelFoldersCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel_folders.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel_folders.create.post>[0]
          options?: Parameters<typeof client.channel_folders.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelFoldersCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelFoldersQueryKey() {
  return ['channel_folders', '/channel_folders'] as const
}

export function getChannelFoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.get>>['error'], null>,
>(options?: Parameters<typeof client.channel_folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelFoldersQueryKey>
  >({
    queryKey: getChannelFoldersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channel_folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChannelFolders<
  TData = Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channel_folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChannelFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelFolders<
  TData = Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channel_folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChannelFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchChannelFoldersMutationKey() {
  return ['channel_folders', '/channel_folders', 'PATCH'] as const
}

export function getPatchChannelFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channel_folders.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channel_folders.patch>[0]
      options?: Parameters<typeof client.channel_folders.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel_folders.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChannelFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channel_folders.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channel_folders.patch>[0]
          options?: Parameters<typeof client.channel_folders.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChannelFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchChannelFoldersChannelFolderIdMutationKey() {
  return ['channel_folders', '/channel_folders/{channel_folder_id}', 'PATCH'] as const
}

export function getPatchChannelFoldersChannelFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel_folders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channel_folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channel_folders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channel_folders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.channel_folders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelFoldersChannelFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel_folders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChannelFoldersChannelFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel_folders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel_folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel_folders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channel_folders>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.channel_folders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChannelFoldersChannelFolderIdMutationOptions<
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

export function getBotsBotIdApiKeyQueryKey(params: Parameters<typeof client.bots>[0]) {
  return ['bots', '/bots/{bot_id}/api_key', params] as const
}

export function getBotsBotIdApiKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: Parameters<ReturnType<typeof client.bots>['api_key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotIdApiKeyQueryKey>
  >({
    queryKey: getBotsBotIdApiKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .api_key.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdApiKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['api_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBotsBotIdApiKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBotsBotIdApiKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['api_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBotsBotIdApiKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBotsBotIdApiKeyRegenerateMutationKey() {
  return ['bots', '/bots/{bot_id}/api_key/regenerate', 'POST'] as const
}

export function getPostBotsBotIdApiKeyRegenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsBotIdApiKeyRegenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).api_key.regenerate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsBotIdApiKeyRegenerate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotsBotIdApiKeyRegenerateMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealTimeMutationKey() {
  return ['real-time', '/real-time', 'POST'] as const
}

export function getPostRealTimeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['real-time']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['real-time']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['real-time']['post']>[0]
      options?: Parameters<(typeof client)['real-time']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['real-time'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealTime<
  TError = Exclude<Awaited<ReturnType<(typeof client)['real-time']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['real-time']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['real-time']['post']>[0]
          options?: Parameters<(typeof client)['real-time']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealTimeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRestErrorHandlingMutationKey() {
  return ['rest-error-handling', '/rest-error-handling', 'POST'] as const
}

export function getPostRestErrorHandlingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest-error-handling']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['rest-error-handling']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['rest-error-handling']['post']>[0]
      options?: Parameters<(typeof client)['rest-error-handling']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestErrorHandlingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['rest-error-handling'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestErrorHandling<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest-error-handling']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['rest-error-handling']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['rest-error-handling']['post']>[0]
          options?: Parameters<(typeof client)['rest-error-handling']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestErrorHandlingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostZulipOutgoingWebhookMutationKey() {
  return ['zulip-outgoing-webhook', '/zulip-outgoing-webhook', 'POST'] as const
}

export function getPostZulipOutgoingWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['zulip-outgoing-webhook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['zulip-outgoing-webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[0]
      options?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostZulipOutgoingWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['zulip-outgoing-webhook'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostZulipOutgoingWebhook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['zulip-outgoing-webhook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['zulip-outgoing-webhook']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[0]
          options?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostZulipOutgoingWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallsBigbluebuttonCreateQueryKey(
  options: Parameters<typeof client.calls.bigbluebutton.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calls', '/calls/bigbluebutton/create', keyArgs] as const
}

export function getCallsBigbluebuttonCreateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.calls.bigbluebutton.create.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCallsBigbluebuttonCreateQueryKey>
  >({
    queryKey: getCallsBigbluebuttonCreateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calls.bigbluebutton.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCallsBigbluebuttonCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallsBigbluebuttonCreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.calls.bigbluebutton.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCallsBigbluebuttonCreateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCallsBigbluebuttonCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCallsBigbluebuttonCreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.calls.bigbluebutton.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCallsBigbluebuttonCreateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCallsNextcloudTalkCreateMutationKey() {
  return ['calls', '/calls/nextcloud_talk/create', 'POST'] as const
}

export function getPostCallsNextcloudTalkCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.nextcloud_talk.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.calls.nextcloud_talk.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.calls.nextcloud_talk.create.post>[0]
      options?: Parameters<typeof client.calls.nextcloud_talk.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsNextcloudTalkCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls.nextcloud_talk.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsNextcloudTalkCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.nextcloud_talk.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.calls.nextcloud_talk.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.calls.nextcloud_talk.create.post>[0]
          options?: Parameters<typeof client.calls.nextcloud_talk.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsNextcloudTalkCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsWebexCreateMutationKey() {
  return ['calls', '/calls/webex/create', 'POST'] as const
}

export function getPostCallsWebexCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.webex.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.calls.webex.create.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.calls.webex.create.post>[0]
      options?: Parameters<typeof client.calls.webex.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsWebexCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls.webex.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsWebexCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.webex.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.calls.webex.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.calls.webex.create.post>[0]
          options?: Parameters<typeof client.calls.webex.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsWebexCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsGoogleMeetCreateMutationKey() {
  return ['calls', '/calls/google_meet/create', 'POST'] as const
}

export function getPostCallsGoogleMeetCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.google_meet.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.calls.google_meet.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.calls.google_meet.create.post>[0]
      options?: Parameters<typeof client.calls.google_meet.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsGoogleMeetCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls.google_meet.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsGoogleMeetCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.google_meet.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.calls.google_meet.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.calls.google_meet.create.post>[0]
          options?: Parameters<typeof client.calls.google_meet.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsGoogleMeetCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsConstructorgroupsCreateMutationKey() {
  return ['calls', '/calls/constructorgroups/create', 'POST'] as const
}

export function getPostCallsConstructorgroupsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.constructorgroups.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.calls.constructorgroups.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.calls.constructorgroups.create.post>[0]
      options?: Parameters<typeof client.calls.constructorgroups.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsConstructorgroupsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls.constructorgroups.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsConstructorgroupsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.constructorgroups.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.calls.constructorgroups.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.calls.constructorgroups.create.post>[0]
          options?: Parameters<typeof client.calls.constructorgroups.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsConstructorgroupsCreateMutationOptions<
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
