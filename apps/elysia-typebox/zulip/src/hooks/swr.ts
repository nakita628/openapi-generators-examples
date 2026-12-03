import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostFetchApiKeyKey() {
  return ['fetch_api_key', '/fetch_api_key', 'POST'] as const
}

export function usePostFetchApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.fetch_api_key.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fetch_api_key.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fetch_api_key.post>[0]
      options?: Parameters<typeof client.fetch_api_key.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFetchApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fetch_api_key.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fetch_api_key.post>[0]
        options?: Parameters<typeof client.fetch_api_key.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fetch_api_key.post>[0]
            options?: Parameters<typeof client.fetch_api_key.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fetch_api_key.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostJwtFetchApiKeyKey() {
  return ['jwt', '/jwt/fetch_api_key', 'POST'] as const
}

export function usePostJwtFetchApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.jwt.fetch_api_key.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.jwt.fetch_api_key.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.jwt.fetch_api_key.post>[0]
      options?: Parameters<typeof client.jwt.fetch_api_key.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJwtFetchApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.jwt.fetch_api_key.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.jwt.fetch_api_key.post>[0]
        options?: Parameters<typeof client.jwt.fetch_api_key.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.jwt.fetch_api_key.post>[0]
            options?: Parameters<typeof client.jwt.fetch_api_key.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.jwt.fetch_api_key.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDevFetchApiKeyKey() {
  return ['dev_fetch_api_key', '/dev_fetch_api_key', 'POST'] as const
}

export function usePostDevFetchApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.dev_fetch_api_key.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dev_fetch_api_key.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dev_fetch_api_key.post>[0]
      options?: Parameters<typeof client.dev_fetch_api_key.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDevFetchApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dev_fetch_api_key.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dev_fetch_api_key.post>[0]
        options?: Parameters<typeof client.dev_fetch_api_key.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dev_fetch_api_key.post>[0]
            options?: Parameters<typeof client.dev_fetch_api_key.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dev_fetch_api_key.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDevListUsersKey() {
  return ['dev_list_users', '/dev_list_users'] as const
}

export function useGetDevListUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.dev_list_users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dev_list_users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDevListUsersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dev_list_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevListUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.dev_list_users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dev_list_users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDevListUsersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dev_list_users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dev_list_users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsKey(options: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function useGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEventsKey() {
  return ['events', '/events', 'DELETE'] as const
}

export function useDeleteEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.delete>[0]
      options?: Parameters<typeof client.events.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.delete>[0]
        options?: Parameters<typeof client.events.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.delete>[0]
            options?: Parameters<typeof client.events.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetStreamIdKey(options: Parameters<typeof client.get_stream_id.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_stream_id', '/get_stream_id', keyArgs] as const
}

export function useGetGetStreamId<
  TError = Exclude<Awaited<ReturnType<typeof client.get_stream_id.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.get_stream_id.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetStreamIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_stream_id.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetStreamId<
  TError = Exclude<Awaited<ReturnType<typeof client.get_stream_id.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.get_stream_id.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetStreamIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get_stream_id.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_stream_id.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarkAllAsReadKey() {
  return ['mark_all_as_read', '/mark_all_as_read', 'POST'] as const
}

export function usePostMarkAllAsRead<
  TError = Exclude<Awaited<ReturnType<typeof client.mark_all_as_read.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mark_all_as_read.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.mark_all_as_read.post>[0]
      options?: Parameters<typeof client.mark_all_as_read.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarkAllAsReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mark_all_as_read.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.mark_all_as_read.post>[0]
        options?: Parameters<typeof client.mark_all_as_read.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.mark_all_as_read.post>[0]
            options?: Parameters<typeof client.mark_all_as_read.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mark_all_as_read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarkStreamAsReadKey() {
  return ['mark_stream_as_read', '/mark_stream_as_read', 'POST'] as const
}

export function usePostMarkStreamAsRead<
  TError = Exclude<Awaited<ReturnType<typeof client.mark_stream_as_read.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mark_stream_as_read.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mark_stream_as_read.post>[0]
      options?: Parameters<typeof client.mark_stream_as_read.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarkStreamAsReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mark_stream_as_read.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mark_stream_as_read.post>[0]
        options?: Parameters<typeof client.mark_stream_as_read.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mark_stream_as_read.post>[0]
            options?: Parameters<typeof client.mark_stream_as_read.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mark_stream_as_read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarkTopicAsReadKey() {
  return ['mark_topic_as_read', '/mark_topic_as_read', 'POST'] as const
}

export function usePostMarkTopicAsRead<
  TError = Exclude<Awaited<ReturnType<typeof client.mark_topic_as_read.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mark_topic_as_read.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mark_topic_as_read.post>[0]
      options?: Parameters<typeof client.mark_topic_as_read.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarkTopicAsReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mark_topic_as_read.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mark_topic_as_read.post>[0]
        options?: Parameters<typeof client.mark_topic_as_read.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mark_topic_as_read.post>[0]
            options?: Parameters<typeof client.mark_topic_as_read.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mark_topic_as_read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAttachmentsKey() {
  return ['attachments', '/attachments'] as const
}

export function useGetAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.attachments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAttachmentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.attachments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAttachmentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAttachmentsAttachmentIdKey() {
  return ['attachments', '/attachments/{attachment_id}', 'DELETE'] as const
}

export function useDeleteAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAttachmentsAttachmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attachments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotStorageKey(options?: Parameters<typeof client.bot_storage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bot_storage', '/bot_storage', keyArgs] as const
}

export function useGetBotStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bot_storage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotStorageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bot_storage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bot_storage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotStorageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.bot_storage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bot_storage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBotStorageKey() {
  return ['bot_storage', '/bot_storage', 'PUT'] as const
}

export function usePutBotStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bot_storage.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bot_storage.put>[0]
      options?: Parameters<typeof client.bot_storage.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBotStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bot_storage.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bot_storage.put>[0]
        options?: Parameters<typeof client.bot_storage.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bot_storage.put>[0]
            options?: Parameters<typeof client.bot_storage.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.bot_storage.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBotStorageKey() {
  return ['bot_storage', '/bot_storage', 'DELETE'] as const
}

export function useDeleteBotStorage<
  TError = Exclude<Awaited<ReturnType<typeof client.bot_storage.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bot_storage.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bot_storage.delete>[0]
      options?: Parameters<typeof client.bot_storage.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBotStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bot_storage.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bot_storage.delete>[0]
        options?: Parameters<typeof client.bot_storage.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bot_storage.delete>[0]
            options?: Parameters<typeof client.bot_storage.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.bot_storage.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDraftsKey() {
  return ['drafts', '/drafts'] as const
}

export function useGetDrafts<
  TError = Exclude<Awaited<ReturnType<typeof client.drafts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.drafts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDraftsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.drafts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDrafts<
  TError = Exclude<Awaited<ReturnType<typeof client.drafts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.drafts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDraftsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.drafts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.drafts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDraftsKey() {
  return ['drafts', '/drafts', 'POST'] as const
}

export function usePostDrafts<
  TError = Exclude<Awaited<ReturnType<typeof client.drafts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.drafts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.drafts.post>[0]
      options?: Parameters<typeof client.drafts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDraftsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.drafts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.drafts.post>[0]
        options?: Parameters<typeof client.drafts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.drafts.post>[0]
            options?: Parameters<typeof client.drafts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.drafts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDraftsDraftIdKey() {
  return ['drafts', '/drafts/{draft_id}', 'DELETE'] as const
}

export function useDeleteDraftsDraftId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drafts>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.drafts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.drafts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.drafts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.drafts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDraftsDraftIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.drafts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.drafts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.drafts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.drafts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.drafts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.drafts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDraftsDraftIdKey() {
  return ['drafts', '/drafts/{draft_id}', 'PATCH'] as const
}

export function usePatchDraftsDraftId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drafts>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.drafts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.drafts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.drafts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.drafts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDraftsDraftIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.drafts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.drafts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.drafts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.drafts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.drafts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.drafts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNavigationViewsKey() {
  return ['navigation_views', '/navigation_views'] as const
}

export function useGetNavigationViews<
  TError = Exclude<Awaited<ReturnType<typeof client.navigation_views.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.navigation_views.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNavigationViewsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.navigation_views.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNavigationViews<
  TError = Exclude<Awaited<ReturnType<typeof client.navigation_views.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.navigation_views.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNavigationViewsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.navigation_views.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.navigation_views.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNavigationViewsKey() {
  return ['navigation_views', '/navigation_views', 'POST'] as const
}

export function usePostNavigationViews<
  TError = Exclude<Awaited<ReturnType<typeof client.navigation_views.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.navigation_views.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.navigation_views.post>[0]
      options?: Parameters<typeof client.navigation_views.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNavigationViewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.navigation_views.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.navigation_views.post>[0]
        options?: Parameters<typeof client.navigation_views.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.navigation_views.post>[0]
            options?: Parameters<typeof client.navigation_views.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.navigation_views.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNavigationViewsFragmentKey() {
  return ['navigation_views', '/navigation_views/{fragment}', 'DELETE'] as const
}

export function useDeleteNavigationViewsFragment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.navigation_views>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.navigation_views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.navigation_views>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNavigationViewsFragmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.navigation_views>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.navigation_views>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.navigation_views(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchNavigationViewsFragmentKey() {
  return ['navigation_views', '/navigation_views/{fragment}', 'PATCH'] as const
}

export function usePatchNavigationViewsFragment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.navigation_views>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.navigation_views>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.navigation_views>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.navigation_views>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.navigation_views>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNavigationViewsFragmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.navigation_views>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.navigation_views>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.navigation_views>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.navigation_views>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.navigation_views>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.navigation_views(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSavedSnippetsKey() {
  return ['saved_snippets', '/saved_snippets'] as const
}

export function useGetSavedSnippets<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_snippets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.saved_snippets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSavedSnippetsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saved_snippets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSavedSnippets<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_snippets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.saved_snippets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSavedSnippetsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.saved_snippets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saved_snippets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSavedSnippetsKey() {
  return ['saved_snippets', '/saved_snippets', 'POST'] as const
}

export function usePostSavedSnippets<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_snippets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.saved_snippets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.saved_snippets.post>[0]
      options?: Parameters<typeof client.saved_snippets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSavedSnippetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.saved_snippets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.saved_snippets.post>[0]
        options?: Parameters<typeof client.saved_snippets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.saved_snippets.post>[0]
            options?: Parameters<typeof client.saved_snippets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.saved_snippets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSavedSnippetsSavedSnippetIdKey() {
  return ['saved_snippets', '/saved_snippets/{saved_snippet_id}', 'DELETE'] as const
}

export function useDeleteSavedSnippetsSavedSnippetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_snippets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSavedSnippetsSavedSnippetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.saved_snippets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.saved_snippets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSavedSnippetsSavedSnippetIdKey() {
  return ['saved_snippets', '/saved_snippets/{saved_snippet_id}', 'PATCH'] as const
}

export function usePatchSavedSnippetsSavedSnippetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.saved_snippets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSavedSnippetsSavedSnippetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.saved_snippets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.saved_snippets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.saved_snippets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRemindersKey() {
  return ['reminders', '/reminders'] as const
}

export function useGetReminders<
  TError = Exclude<Awaited<ReturnType<typeof client.reminders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reminders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRemindersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reminders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReminders<
  TError = Exclude<Awaited<ReturnType<typeof client.reminders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reminders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRemindersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reminders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reminders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRemindersKey() {
  return ['reminders', '/reminders', 'POST'] as const
}

export function usePostReminders<
  TError = Exclude<Awaited<ReturnType<typeof client.reminders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reminders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reminders.post>[0]
      options?: Parameters<typeof client.reminders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemindersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reminders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reminders.post>[0]
        options?: Parameters<typeof client.reminders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reminders.post>[0]
            options?: Parameters<typeof client.reminders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reminders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRemindersReminderIdKey() {
  return ['reminders', '/reminders/{reminder_id}', 'DELETE'] as const
}

export function useDeleteRemindersReminderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reminders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reminders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reminders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reminders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reminders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRemindersReminderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reminders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reminders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reminders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.reminders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reminders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reminders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScheduledMessagesKey() {
  return ['scheduled_messages', '/scheduled_messages'] as const
}

export function useGetScheduledMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.scheduled_messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scheduled_messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scheduled_messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScheduledMessagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.scheduled_messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scheduled_messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScheduledMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.scheduled_messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scheduled_messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scheduled_messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScheduledMessagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.scheduled_messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scheduled_messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScheduledMessagesKey() {
  return ['scheduled_messages', '/scheduled_messages', 'POST'] as const
}

export function usePostScheduledMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.scheduled_messages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scheduled_messages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scheduled_messages.post>[0]
      options?: Parameters<typeof client.scheduled_messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScheduledMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scheduled_messages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scheduled_messages.post>[0]
        options?: Parameters<typeof client.scheduled_messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scheduled_messages.post>[0]
            options?: Parameters<typeof client.scheduled_messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scheduled_messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScheduledMessagesScheduledMessageIdKey() {
  return ['scheduled_messages', '/scheduled_messages/{scheduled_message_id}', 'DELETE'] as const
}

export function useDeleteScheduledMessagesScheduledMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scheduled_messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScheduledMessagesScheduledMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scheduled_messages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scheduled_messages(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchScheduledMessagesScheduledMessageIdKey() {
  return ['scheduled_messages', '/scheduled_messages/{scheduled_message_id}', 'PATCH'] as const
}

export function usePatchScheduledMessagesScheduledMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scheduled_messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchScheduledMessagesScheduledMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scheduled_messages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.scheduled_messages>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scheduled_messages(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDefaultStreamsKey() {
  return ['default_streams', '/default_streams', 'POST'] as const
}

export function usePostDefaultStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.default_streams.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.default_streams.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.default_streams.post>[0]
      options?: Parameters<typeof client.default_streams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDefaultStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.default_streams.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.default_streams.post>[0]
        options?: Parameters<typeof client.default_streams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.default_streams.post>[0]
            options?: Parameters<typeof client.default_streams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.default_streams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDefaultStreamsKey() {
  return ['default_streams', '/default_streams', 'DELETE'] as const
}

export function useDeleteDefaultStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.default_streams.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.default_streams.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.default_streams.delete>[0]
      options?: Parameters<typeof client.default_streams.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDefaultStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.default_streams.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.default_streams.delete>[0]
        options?: Parameters<typeof client.default_streams.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.default_streams.delete>[0]
            options?: Parameters<typeof client.default_streams.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.default_streams.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagesKey(options?: Parameters<typeof client.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages', keyArgs] as const
}

export function useGetMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagesKey() {
  return ['messages', '/messages', 'POST'] as const
}

export function usePostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.post>[0]
      options?: Parameters<typeof client.messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.post>[0]
        options?: Parameters<typeof client.messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.post>[0]
            options?: Parameters<typeof client.messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagesMessageIdHistoryKey(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/{message_id}/history', params, keyArgs] as const
}

export function useGetMessagesMessageIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messages>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMessageIdHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages(params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagesMessageIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messages>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMessageIdHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages(params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMessagesFlagsKey() {
  return ['messages', '/messages/flags', 'POST'] as const
}

export function usePostMessagesFlags<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.flags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.flags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.flags.post>[0]
      options?: Parameters<typeof client.messages.flags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesFlagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.flags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.flags.post>[0]
        options?: Parameters<typeof client.messages.flags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.flags.post>[0]
            options?: Parameters<typeof client.messages.flags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.flags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesFlagsNarrowKey() {
  return ['messages', '/messages/flags/narrow', 'POST'] as const
}

export function usePostMessagesFlagsNarrow<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.flags.narrow.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.flags.narrow.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.flags.narrow.post>[0]
      options?: Parameters<typeof client.messages.flags.narrow.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesFlagsNarrowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.messages.flags.narrow.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.flags.narrow.post>[0]
        options?: Parameters<typeof client.messages.flags.narrow.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.flags.narrow.post>[0]
            options?: Parameters<typeof client.messages.flags.narrow.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.flags.narrow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesRenderKey() {
  return ['messages', '/messages/render', 'POST'] as const
}

export function usePostMessagesRender<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.render.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.render.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.render.post>[0]
      options?: Parameters<typeof client.messages.render.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesRenderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.render.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.render.post>[0]
        options?: Parameters<typeof client.messages.render.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.render.post>[0]
            options?: Parameters<typeof client.messages.render.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.render.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesMessageIdReactionsKey() {
  return ['messages', '/messages/{message_id}/reactions', 'POST'] as const
}

export function usePostMessagesMessageIdReactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesMessageIdReactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['reactions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages(params).reactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMessagesMessageIdReactionsKey() {
  return ['messages', '/messages/{message_id}/reactions', 'DELETE'] as const
}

export function useDeleteMessagesMessageIdReactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMessagesMessageIdReactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['reactions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['reactions']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .messages(params)
          .reactions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMessagesMessageIdReadReceiptsKey(
  params: Parameters<typeof client.messages>[0],
) {
  return ['messages', '/messages/{message_id}/read_receipts', params] as const
}

export function useGetMessagesMessageIdReadReceipts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messages>['read_receipts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMessageIdReadReceiptsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages(params).read_receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagesMessageIdReadReceipts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messages>['read_receipts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMessageIdReadReceiptsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['read_receipts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages(params).read_receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagesMatchesNarrowKey(
  options: Parameters<typeof client.messages.matches_narrow.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/matches_narrow', keyArgs] as const
}

export function useGetMessagesMatchesNarrow<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.matches_narrow.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.messages.matches_narrow.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMatchesNarrowKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages.matches_narrow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagesMatchesNarrow<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.matches_narrow.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.messages.matches_narrow.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMatchesNarrowKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.messages.matches_narrow.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages.matches_narrow.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMessagesMessageIdKey(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/{message_id}', params, keyArgs] as const
}

export function useGetMessagesMessageId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMessageIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMessagesMessageId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMessagesMessageIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMessagesMessageIdKey() {
  return ['messages', '/messages/{message_id}', 'DELETE'] as const
}

export function useDeleteMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMessagesMessageIdKey() {
  return ['messages', '/messages/{message_id}', 'PATCH'] as const
}

export function usePatchMessagesMessageId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesMessageIdReportKey() {
  return ['messages', '/messages/{message_id}/report', 'POST'] as const
}

export function usePostMessagesMessageIdReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['report']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['report']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['report']['post']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['report']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesMessageIdReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['report']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['report']['post']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['report']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messages>['report']['post']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['report']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages(params).report.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserUploadsKey() {
  return ['user_uploads', '/user_uploads', 'POST'] as const
}

export function usePostUserUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.user_uploads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_uploads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user_uploads.post>[0]
      options?: Parameters<typeof client.user_uploads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user_uploads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user_uploads.post>[0]
        options?: Parameters<typeof client.user_uploads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user_uploads.post>[0]
            options?: Parameters<typeof client.user_uploads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_uploads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetThumbnailStatusRealmIdStrFilenameKey(
  params: Parameters<typeof client.thumbnail.status>[0],
  params2: Parameters<ReturnType<typeof client.thumbnail.status>>[0],
) {
  return ['thumbnail', '/thumbnail/status/{realm_id_str}/{filename}', params, params2] as const
}

export function useGetThumbnailStatusRealmIdStrFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.thumbnail.status>[0],
  params2: Parameters<ReturnType<typeof client.thumbnail.status>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThumbnailStatusRealmIdStrFilenameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.thumbnail.status(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThumbnailStatusRealmIdStrFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.thumbnail.status>[0],
  params2: Parameters<ReturnType<typeof client.thumbnail.status>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThumbnailStatusRealmIdStrFilenameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.thumbnail.status>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.thumbnail.status(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserUploadsRealmIdStrFilenameKey(
  params: Parameters<typeof client.user_uploads>[0],
  params2: Parameters<ReturnType<typeof client.user_uploads>>[0],
) {
  return ['user_uploads', '/user_uploads/{realm_id_str}/{filename}', params, params2] as const
}

export function useGetUserUploadsRealmIdStrFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_uploads>[0],
  params2: Parameters<ReturnType<typeof client.user_uploads>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.user_uploads>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUploadsRealmIdStrFilenameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_uploads(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUploadsRealmIdStrFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_uploads>[0],
  params2: Parameters<ReturnType<typeof client.user_uploads>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.user_uploads>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUploadsRealmIdStrFilenameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_uploads>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_uploads(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersKey() {
  return ['users', '/users', 'POST'] as const
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options?: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUserIdReactivateKey() {
  return ['users', '/users/{user_id}/reactivate', 'POST'] as const
}

export function usePostUsersUserIdReactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdReactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['reactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['reactivate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).reactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdStatusKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/status', params] as const
}

export function useGetUsersUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserIdStatusKey() {
  return ['users', '/users/{user_id}/status', 'POST'] as const
}

export function usePostUsersUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['status']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['status']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['status']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['status']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdOrEmailPresenceKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id_or_email}/presence', params] as const
}

export function useGetUsersUserIdOrEmailPresence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdOrEmailPresenceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).presence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdOrEmailPresence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['presence']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdOrEmailPresenceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['presence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).presence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersMeKey() {
  return ['users', '/users/me'] as const
}

export function useGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersMeKey() {
  return ['users', '/users/me', 'DELETE'] as const
}

export function useDeleteUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.users.me.delete>[0]
      options?: Parameters<typeof client.users.me.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.me.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.users.me.delete>[0]
        options?: Parameters<typeof client.users.me.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.users.me.delete>[0]
            options?: Parameters<typeof client.users.me.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMeApiKeyRegenerateKey() {
  return ['users', '/users/me/api_key/regenerate', 'POST'] as const
}

export function usePostUsersMeApiKeyRegenerate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.api_key.regenerate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.api_key.regenerate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.users.me.api_key.regenerate.post>[0]
      options?: Parameters<typeof client.users.me.api_key.regenerate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeApiKeyRegenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.api_key.regenerate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.users.me.api_key.regenerate.post>[0]
        options?: Parameters<typeof client.users.me.api_key.regenerate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.users.me.api_key.regenerate.post>[0]
            options?: Parameters<typeof client.users.me.api_key.regenerate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.api_key.regenerate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeAlertWordsKey() {
  return ['users', '/users/me/alert_words'] as const
}

export function useGetUsersMeAlertWords<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.alert_words.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.alert_words.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeAlertWordsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.alert_words.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.alert_words.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeAlertWords<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.alert_words.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.alert_words.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeAlertWordsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.alert_words.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.alert_words.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersMeAlertWordsKey() {
  return ['users', '/users/me/alert_words', 'POST'] as const
}

export function usePostUsersMeAlertWords<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.alert_words.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.alert_words.post>[0]
      options?: Parameters<typeof client.users.me.alert_words.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeAlertWordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.alert_words.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.alert_words.post>[0]
        options?: Parameters<typeof client.users.me.alert_words.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.alert_words.post>[0]
            options?: Parameters<typeof client.users.me.alert_words.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.alert_words.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersMeAlertWordsKey() {
  return ['users', '/users/me/alert_words', 'DELETE'] as const
}

export function useDeleteUsersMeAlertWords<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alert_words.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.alert_words.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.alert_words.delete>[0]
      options?: Parameters<typeof client.users.me.alert_words.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersMeAlertWordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.alert_words.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.alert_words.delete>[0]
        options?: Parameters<typeof client.users.me.alert_words.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.alert_words.delete>[0]
            options?: Parameters<typeof client.users.me.alert_words.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.alert_words.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMePresenceKey() {
  return ['users', '/users/me/presence', 'POST'] as const
}

export function usePostUsersMePresence<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.presence.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.presence.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.presence.post>[0]
      options?: Parameters<typeof client.users.me.presence.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMePresenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.me.presence.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.presence.post>[0]
        options?: Parameters<typeof client.users.me.presence.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.presence.post>[0]
            options?: Parameters<typeof client.users.me.presence.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.presence.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersMeProfileDataKey() {
  return ['users', '/users/me/profile_data', 'DELETE'] as const
}

export function useDeleteUsersMeProfileData<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.profile_data.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.profile_data.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.profile_data.delete>[0]
      options?: Parameters<typeof client.users.me.profile_data.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersMeProfileDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.profile_data.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.profile_data.delete>[0]
        options?: Parameters<typeof client.users.me.profile_data.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.profile_data.delete>[0]
            options?: Parameters<typeof client.users.me.profile_data.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.profile_data.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersMeProfileDataKey() {
  return ['users', '/users/me/profile_data', 'PATCH'] as const
}

export function usePatchUsersMeProfileData<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.profile_data.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.profile_data.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.profile_data.patch>[0]
      options?: Parameters<typeof client.users.me.profile_data.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersMeProfileDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.profile_data.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.profile_data.patch>[0]
        options?: Parameters<typeof client.users.me.profile_data.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.profile_data.patch>[0]
            options?: Parameters<typeof client.users.me.profile_data.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.profile_data.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMeStatusKey() {
  return ['users', '/users/me/status', 'POST'] as const
}

export function usePostUsersMeStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.status.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.status.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.status.post>[0]
      options?: Parameters<typeof client.users.me.status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.me.status.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.status.post>[0]
        options?: Parameters<typeof client.users.me.status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.status.post>[0]
            options?: Parameters<typeof client.users.me.status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeStreamIdTopicsKey(
  params: Parameters<typeof client.users.me>[0],
  options?: Parameters<ReturnType<typeof client.users.me>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/{stream_id}/topics', params, keyArgs] as const
}

export function useGetUsersMeStreamIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.me>['topics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeStreamIdTopicsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me(params).topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeStreamIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.me>['topics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeStreamIdTopicsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me(params).topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersMeSubscriptionsKey(
  options?: Parameters<typeof client.users.me.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/subscriptions', keyArgs] as const
}

export function useGetUsersMeSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.users.me.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMeSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersMeSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.users.me.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersMeSubscriptionsKey() {
  return ['users', '/users/me/subscriptions', 'POST'] as const
}

export function usePostUsersMeSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.subscriptions.post>[0]
      options?: Parameters<typeof client.users.me.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.subscriptions.post>[0]
        options?: Parameters<typeof client.users.me.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.subscriptions.post>[0]
            options?: Parameters<typeof client.users.me.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersMeSubscriptionsKey() {
  return ['users', '/users/me/subscriptions', 'DELETE'] as const
}

export function useDeleteUsersMeSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.subscriptions.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.subscriptions.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.subscriptions.delete>[0]
      options?: Parameters<typeof client.users.me.subscriptions.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersMeSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.subscriptions.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.subscriptions.delete>[0]
        options?: Parameters<typeof client.users.me.subscriptions.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.subscriptions.delete>[0]
            options?: Parameters<typeof client.users.me.subscriptions.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.subscriptions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersMeSubscriptionsMutedTopicsKey() {
  return ['users', '/users/me/subscriptions/muted_topics', 'PATCH'] as const
}

export function usePatchUsersMeSubscriptionsMutedTopics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.subscriptions.muted_topics.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.subscriptions.muted_topics.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[0]
      options?: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersMeSubscriptionsMutedTopicsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.subscriptions.muted_topics.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[0]
        options?: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[0]
            options?: Parameters<typeof client.users.me.subscriptions.muted_topics.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.subscriptions.muted_topics.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMobilePushTestNotificationKey() {
  return ['mobile_push', '/mobile_push/test_notification', 'POST'] as const
}

export function usePostMobilePushTestNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mobile_push.test_notification.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mobile_push.test_notification.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mobile_push.test_notification.post>[0]
      options?: Parameters<typeof client.mobile_push.test_notification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMobilePushTestNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.mobile_push.test_notification.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mobile_push.test_notification.post>[0]
        options?: Parameters<typeof client.mobile_push.test_notification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mobile_push.test_notification.post>[0]
            options?: Parameters<typeof client.mobile_push.test_notification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mobile_push.test_notification.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMobilePushE2eeTestNotificationKey() {
  return ['mobile_push', '/mobile_push/e2ee/test_notification', 'POST'] as const
}

export function usePostMobilePushE2eeTestNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.mobile_push.e2ee.test_notification.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mobile_push.e2ee.test_notification.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[0]
      options?: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMobilePushE2eeTestNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.mobile_push.e2ee.test_notification.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[0]
        options?: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[0]
            options?: Parameters<typeof client.mobile_push.e2ee.test_notification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mobile_push.e2ee.test_notification.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMobilePushRegisterKey() {
  return ['mobile_push', '/mobile_push/register', 'POST'] as const
}

export function usePostMobilePushRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.mobile_push.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mobile_push.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mobile_push.register.post>[0]
      options?: Parameters<typeof client.mobile_push.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMobilePushRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.mobile_push.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mobile_push.register.post>[0]
        options?: Parameters<typeof client.mobile_push.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mobile_push.register.post>[0]
            options?: Parameters<typeof client.mobile_push.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mobile_push.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRemotesPushE2eeRegisterKey() {
  return ['remotes', '/remotes/push/e2ee/register', 'POST'] as const
}

export function usePostRemotesPushE2eeRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.remotes.push.e2ee.register.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.remotes.push.e2ee.register.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.remotes.push.e2ee.register.post>[0]
      options?: Parameters<typeof client.remotes.push.e2ee.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemotesPushE2eeRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.remotes.push.e2ee.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.remotes.push.e2ee.register.post>[0]
        options?: Parameters<typeof client.remotes.push.e2ee.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.remotes.push.e2ee.register.post>[0]
            options?: Parameters<typeof client.remotes.push.e2ee.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.remotes.push.e2ee.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegisterClientDeviceKey() {
  return ['register_client_device', '/register_client_device', 'POST'] as const
}

export function usePostRegisterClientDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.register_client_device.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.register_client_device.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.register_client_device.post>[0]
      options?: Parameters<typeof client.register_client_device.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegisterClientDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.register_client_device.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.register_client_device.post>[0]
        options?: Parameters<typeof client.register_client_device.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.register_client_device.post>[0]
            options?: Parameters<typeof client.register_client_device.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.register_client_device.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRemoveClientDeviceKey() {
  return ['remove_client_device', '/remove_client_device', 'POST'] as const
}

export function usePostRemoveClientDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.remove_client_device.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.remove_client_device.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.remove_client_device.post>[0]
      options?: Parameters<typeof client.remove_client_device.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemoveClientDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.remove_client_device.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.remove_client_device.post>[0]
        options?: Parameters<typeof client.remove_client_device.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.remove_client_device.post>[0]
            options?: Parameters<typeof client.remove_client_device.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.remove_client_device.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserTopicsKey() {
  return ['user_topics', '/user_topics', 'POST'] as const
}

export function usePostUserTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.user_topics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_topics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user_topics.post>[0]
      options?: Parameters<typeof client.user_topics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserTopicsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user_topics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user_topics.post>[0]
        options?: Parameters<typeof client.user_topics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user_topics.post>[0]
            options?: Parameters<typeof client.user_topics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_topics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMeMutedUsersMutedUserIdKey() {
  return ['users', '/users/me/muted_users/{muted_user_id}', 'POST'] as const
}

export function usePostUsersMeMutedUsersMutedUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.muted_users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeMutedUsersMutedUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[0]
            options?: Parameters<ReturnType<typeof client.users.me.muted_users>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me
          .muted_users(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersMeMutedUsersMutedUserIdKey() {
  return ['users', '/users/me/muted_users/{muted_user_id}', 'DELETE'] as const
}

export function useDeleteUsersMeMutedUsersMutedUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.muted_users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersMeMutedUsersMutedUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.muted_users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users.me.muted_users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me
          .muted_users(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMeApnsDeviceTokenKey() {
  return ['users', '/users/me/apns_device_token', 'POST'] as const
}

export function usePostUsersMeApnsDeviceToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.apns_device_token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.apns_device_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.apns_device_token.post>[0]
      options?: Parameters<typeof client.users.me.apns_device_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeApnsDeviceTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.apns_device_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.apns_device_token.post>[0]
        options?: Parameters<typeof client.users.me.apns_device_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.apns_device_token.post>[0]
            options?: Parameters<typeof client.users.me.apns_device_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.apns_device_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersMeApnsDeviceTokenKey() {
  return ['users', '/users/me/apns_device_token', 'DELETE'] as const
}

export function useDeleteUsersMeApnsDeviceToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.apns_device_token.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.apns_device_token.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.apns_device_token.delete>[0]
      options?: Parameters<typeof client.users.me.apns_device_token.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersMeApnsDeviceTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.apns_device_token.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.apns_device_token.delete>[0]
        options?: Parameters<typeof client.users.me.apns_device_token.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.apns_device_token.delete>[0]
            options?: Parameters<typeof client.users.me.apns_device_token.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.apns_device_token.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMeAndroidGcmRegIdKey() {
  return ['users', '/users/me/android_gcm_reg_id', 'POST'] as const
}

export function usePostUsersMeAndroidGcmRegId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.android_gcm_reg_id.post>[0]
      options?: Parameters<typeof client.users.me.android_gcm_reg_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeAndroidGcmRegIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.android_gcm_reg_id.post>[0]
        options?: Parameters<typeof client.users.me.android_gcm_reg_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.android_gcm_reg_id.post>[0]
            options?: Parameters<typeof client.users.me.android_gcm_reg_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.android_gcm_reg_id.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersMeAndroidGcmRegIdKey() {
  return ['users', '/users/me/android_gcm_reg_id', 'DELETE'] as const
}

export function useDeleteUsersMeAndroidGcmRegId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[0]
      options?: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersMeAndroidGcmRegIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.android_gcm_reg_id.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[0]
        options?: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[0]
            options?: Parameters<typeof client.users.me.android_gcm_reg_id.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.android_gcm_reg_id.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdSubscriptionsStreamIdKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['subscriptions']>[0],
) {
  return ['users', '/users/{user_id}/subscriptions/{stream_id}', params, params2] as const
}

export function useGetUsersUserIdSubscriptionsStreamId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSubscriptionsStreamIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).subscriptions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdSubscriptionsStreamId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdSubscriptionsStreamIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['subscriptions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).subscriptions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserIdChannelsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/channels', params] as const
}

export function useGetUsersUserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdChannelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdChannelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRealmEmojiEmojiNameKey() {
  return ['realm', '/realm/emoji/{emoji_name}', 'POST'] as const
}

export function usePostRealmEmojiEmojiName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.realm.emoji>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.realm.emoji>['post']>[0]
        options?: Parameters<ReturnType<typeof client.realm.emoji>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealmEmojiEmojiNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.realm.emoji>['post']>[0]
        options?: Parameters<ReturnType<typeof client.realm.emoji>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.realm.emoji>['post']>[0]
            options?: Parameters<ReturnType<typeof client.realm.emoji>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.emoji(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRealmEmojiEmojiNameKey() {
  return ['realm', '/realm/emoji/{emoji_name}', 'DELETE'] as const
}

export function useDeleteRealmEmojiEmojiName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.realm.emoji>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRealmEmojiEmojiNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.emoji>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.realm.emoji>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.emoji(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRealmEmojiKey() {
  return ['realm', '/realm/emoji'] as const
}

export function useGetRealmEmoji<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.emoji.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.emoji.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmEmojiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.emoji.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRealmEmoji<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.emoji.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.emoji.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmEmojiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.realm.emoji.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.emoji.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRealmPresenceKey() {
  return ['realm', '/realm/presence'] as const
}

export function useGetRealmPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.presence.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.presence.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmPresenceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.presence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRealmPresence<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.presence.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.presence.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmPresenceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.realm.presence.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.presence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRealmDomainsKey() {
  return ['realm', '/realm/domains'] as const
}

export function useGetRealmDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmDomainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRealmDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmDomainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.realm.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRealmDomainsKey() {
  return ['realm', '/realm/domains', 'POST'] as const
}

export function usePostRealmDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.domains.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.domains.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.realm.domains.post>[0]
      options?: Parameters<typeof client.realm.domains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealmDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.realm.domains.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.realm.domains.post>[0]
        options?: Parameters<typeof client.realm.domains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.realm.domains.post>[0]
            options?: Parameters<typeof client.realm.domains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRealmDomainsDomainKey() {
  return ['realm', '/realm/domains/{domain}', 'DELETE'] as const
}

export function useDeleteRealmDomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.domains>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.realm.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRealmDomainsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.realm.domains>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.domains(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRealmDomainsDomainKey() {
  return ['realm', '/realm/domains/{domain}', 'PATCH'] as const
}

export function usePatchRealmDomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.domains>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.realm.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.domains>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.realm.domains>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.realm.domains>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRealmDomainsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.domains>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.realm.domains>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.realm.domains>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.realm.domains>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.realm.domains>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.domains(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRealmDeactivateKey() {
  return ['realm', '/realm/deactivate', 'POST'] as const
}

export function usePostRealmDeactivate<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.deactivate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.deactivate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.realm.deactivate.post>[0]
      options?: Parameters<typeof client.realm.deactivate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealmDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.realm.deactivate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.realm.deactivate.post>[0]
        options?: Parameters<typeof client.realm.deactivate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.realm.deactivate.post>[0]
            options?: Parameters<typeof client.realm.deactivate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRealmProfileFieldsKey() {
  return ['realm', '/realm/profile_fields'] as const
}

export function useGetRealmProfileFields<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.profile_fields.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.profile_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmProfileFieldsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.realm.profile_fields.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.profile_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRealmProfileFields<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.profile_fields.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.profile_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmProfileFieldsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.realm.profile_fields.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.profile_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRealmProfileFieldsKey() {
  return ['realm', '/realm/profile_fields', 'POST'] as const
}

export function usePostRealmProfileFields<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.profile_fields.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.realm.profile_fields.post>[0]
      options?: Parameters<typeof client.realm.profile_fields.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealmProfileFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.realm.profile_fields.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.realm.profile_fields.post>[0]
        options?: Parameters<typeof client.realm.profile_fields.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.realm.profile_fields.post>[0]
            options?: Parameters<typeof client.realm.profile_fields.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.profile_fields.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRealmProfileFieldsKey() {
  return ['realm', '/realm/profile_fields', 'PATCH'] as const
}

export function usePatchRealmProfileFields<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.profile_fields.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.profile_fields.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.realm.profile_fields.patch>[0]
      options?: Parameters<typeof client.realm.profile_fields.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRealmProfileFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.realm.profile_fields.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.realm.profile_fields.patch>[0]
        options?: Parameters<typeof client.realm.profile_fields.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.realm.profile_fields.patch>[0]
            options?: Parameters<typeof client.realm.profile_fields.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.profile_fields.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRealmProfileFieldsFieldIdKey() {
  return ['realm', '/realm/profile_fields/{field_id}', 'DELETE'] as const
}

export function useDeleteRealmProfileFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.realm.profile_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRealmProfileFieldsFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.realm.profile_fields>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm
          .profile_fields(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRealmProfileFieldsFieldIdKey() {
  return ['realm', '/realm/profile_fields/{field_id}', 'PATCH'] as const
}

export function usePatchRealmProfileFieldsFieldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.realm.profile_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRealmProfileFieldsFieldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.profile_fields>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.realm.profile_fields>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm
          .profile_fields(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRealmUserSettingsDefaultsKey() {
  return ['realm', '/realm/user_settings_defaults', 'PATCH'] as const
}

export function usePatchRealmUserSettingsDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.realm.user_settings_defaults.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.realm.user_settings_defaults.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.realm.user_settings_defaults.patch>[0]
      options?: Parameters<typeof client.realm.user_settings_defaults.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRealmUserSettingsDefaultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.realm.user_settings_defaults.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.realm.user_settings_defaults.patch>[0]
        options?: Parameters<typeof client.realm.user_settings_defaults.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.realm.user_settings_defaults.patch>[0]
            options?: Parameters<typeof client.realm.user_settings_defaults.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.user_settings_defaults.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMeAvatarKey() {
  return ['users', '/users/me/avatar', 'POST'] as const
}

export function usePostUsersMeAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.avatar.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.avatar.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.avatar.post>[0]
      options?: Parameters<typeof client.users.me.avatar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.me.avatar.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.avatar.post>[0]
        options?: Parameters<typeof client.users.me.avatar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.avatar.post>[0]
            options?: Parameters<typeof client.users.me.avatar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.avatar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersMeAvatarKey() {
  return ['users', '/users/me/avatar', 'DELETE'] as const
}

export function useDeleteUsersMeAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.avatar.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.avatar.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.users.me.avatar.delete>[0]
      options?: Parameters<typeof client.users.me.avatar.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersMeAvatarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.me.avatar.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.users.me.avatar.delete>[0]
        options?: Parameters<typeof client.users.me.avatar.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.users.me.avatar.delete>[0]
            options?: Parameters<typeof client.users.me.avatar.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.avatar.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersMeSubscriptionsPropertiesKey() {
  return ['users', '/users/me/subscriptions/properties', 'POST'] as const
}

export function usePostUsersMeSubscriptionsProperties<
  TError = Exclude<
    Awaited<ReturnType<typeof client.users.me.subscriptions.properties.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.me.subscriptions.properties.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.me.subscriptions.properties.post>[0]
      options?: Parameters<typeof client.users.me.subscriptions.properties.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersMeSubscriptionsPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.me.subscriptions.properties.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.me.subscriptions.properties.post>[0]
        options?: Parameters<typeof client.users.me.subscriptions.properties.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.me.subscriptions.properties.post>[0]
            options?: Parameters<typeof client.users.me.subscriptions.properties.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me.subscriptions.properties.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersMeSubscriptionsStreamIdKey() {
  return ['users', '/users/me/subscriptions/{stream_id}', 'PATCH'] as const
}

export function usePatchUsersMeSubscriptionsStreamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.subscriptions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.me.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersMeSubscriptionsStreamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.me.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users.me.subscriptions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.me
          .subscriptions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersEmailKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{email}', params, keyArgs] as const
}

export function useGetUsersEmail<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersEmailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersEmail<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersEmailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchUsersEmailKey() {
  return ['users', '/users/{email}', 'PATCH'] as const
}

export function usePatchUsersEmail<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}', params, keyArgs] as const
}

export function useGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIdKey() {
  return ['users', '/users/{user_id}', 'DELETE'] as const
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdKey() {
  return ['users', '/users/{user_id}', 'PATCH'] as const
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRealmLinkifiersKey() {
  return ['realm', '/realm/linkifiers'] as const
}

export function useGetRealmLinkifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.linkifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.linkifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmLinkifiersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.linkifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRealmLinkifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.linkifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.realm.linkifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRealmLinkifiersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.realm.linkifiers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.realm.linkifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRealmLinkifiersKey() {
  return ['realm', '/realm/linkifiers', 'PATCH'] as const
}

export function usePatchRealmLinkifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.linkifiers.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.linkifiers.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.realm.linkifiers.patch>[0]
      options?: Parameters<typeof client.realm.linkifiers.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRealmLinkifiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.realm.linkifiers.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.realm.linkifiers.patch>[0]
        options?: Parameters<typeof client.realm.linkifiers.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.realm.linkifiers.patch>[0]
            options?: Parameters<typeof client.realm.linkifiers.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.linkifiers.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRealmFiltersKey() {
  return ['realm', '/realm/filters', 'POST'] as const
}

export function usePostRealmFilters<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.filters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.filters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.realm.filters.post>[0]
      options?: Parameters<typeof client.realm.filters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealmFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.realm.filters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.realm.filters.post>[0]
        options?: Parameters<typeof client.realm.filters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.realm.filters.post>[0]
            options?: Parameters<typeof client.realm.filters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.filters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRealmFiltersFilterIdKey() {
  return ['realm', '/realm/filters/{filter_id}', 'DELETE'] as const
}

export function useDeleteRealmFiltersFilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.filters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.realm.filters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.filters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRealmFiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.filters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.realm.filters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.filters(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRealmFiltersFilterIdKey() {
  return ['realm', '/realm/filters/{filter_id}', 'PATCH'] as const
}

export function usePatchRealmFiltersFilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.filters>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.realm.filters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.filters>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.realm.filters>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.realm.filters>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRealmFiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.filters>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.realm.filters>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.realm.filters>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.realm.filters>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.realm.filters>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.filters(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRealmPlaygroundsKey() {
  return ['realm', '/realm/playgrounds', 'POST'] as const
}

export function usePostRealmPlaygrounds<
  TError = Exclude<Awaited<ReturnType<typeof client.realm.playgrounds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.realm.playgrounds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.realm.playgrounds.post>[0]
      options?: Parameters<typeof client.realm.playgrounds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealmPlaygroundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.realm.playgrounds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.realm.playgrounds.post>[0]
        options?: Parameters<typeof client.realm.playgrounds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.realm.playgrounds.post>[0]
            options?: Parameters<typeof client.realm.playgrounds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.playgrounds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRealmPlaygroundsPlaygroundIdKey() {
  return ['realm', '/realm/playgrounds/{playground_id}', 'DELETE'] as const
}

export function useDeleteRealmPlaygroundsPlaygroundId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.realm.playgrounds>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.realm.playgrounds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.playgrounds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRealmPlaygroundsPlaygroundIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.realm.playgrounds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.realm.playgrounds>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.playgrounds(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteExportRealmExportIdKey() {
  return ['export', '/export/realm/{export_id}', 'DELETE'] as const
}

export function useDeleteExportRealmExportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export.realm>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.export.realm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.realm>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.export.realm>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.export.realm>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteExportRealmExportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.export.realm>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.export.realm>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.export.realm>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.export.realm>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.export.realm>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.export.realm(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExportRealmKey() {
  return ['export', '/export/realm'] as const
}

export function useGetExportRealm<
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.export.realm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExportRealmKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.realm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportRealm<
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.export.realm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExportRealmKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.export.realm.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.realm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExportRealmKey() {
  return ['export', '/export/realm', 'POST'] as const
}

export function usePostExportRealm<
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.export.realm.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.export.realm.post>[0]
      options?: Parameters<typeof client.export.realm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportRealmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.export.realm.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.export.realm.post>[0]
        options?: Parameters<typeof client.export.realm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.export.realm.post>[0]
            options?: Parameters<typeof client.export.realm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.export.realm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExportRealmConsentsKey() {
  return ['export', '/export/realm/consents'] as const
}

export function useGetExportRealmConsents<
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.consents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.export.realm.consents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.export.realm.consents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportRealmConsentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.export.realm.consents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.realm.consents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExportRealmConsents<
  TError = Exclude<Awaited<ReturnType<typeof client.export.realm.consents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.export.realm.consents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.export.realm.consents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExportRealmConsentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.export.realm.consents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.export.realm.consents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInvitesKey() {
  return ['invites', '/invites'] as const
}

export function useGetInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInvitesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInvitesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.invites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInvitesKey() {
  return ['invites', '/invites', 'POST'] as const
}

export function usePostInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invites.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invites.post>[0]
      options?: Parameters<typeof client.invites.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invites.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invites.post>[0]
        options?: Parameters<typeof client.invites.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invites.post>[0]
            options?: Parameters<typeof client.invites.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvitesMultiuseKey() {
  return ['invites', '/invites/multiuse', 'POST'] as const
}

export function usePostInvitesMultiuse<
  TError = Exclude<Awaited<ReturnType<typeof client.invites.multiuse.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invites.multiuse.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invites.multiuse.post>[0]
      options?: Parameters<typeof client.invites.multiuse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitesMultiuseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invites.multiuse.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invites.multiuse.post>[0]
        options?: Parameters<typeof client.invites.multiuse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invites.multiuse.post>[0]
            options?: Parameters<typeof client.invites.multiuse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invites.multiuse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInvitesInviteIdKey() {
  return ['invites', '/invites/{invite_id}', 'DELETE'] as const
}

export function useDeleteInvitesInviteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.invites>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInvitesInviteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.invites>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invites>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.invites>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invites(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInvitesMultiuseInviteIdKey() {
  return ['invites', '/invites/multiuse/{invite_id}', 'DELETE'] as const
}

export function useDeleteInvitesMultiuseInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invites.multiuse>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invites.multiuse>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites.multiuse>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInvitesMultiuseInviteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites.multiuse>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.invites.multiuse>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invites.multiuse(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvitesInviteIdResendKey() {
  return ['invites', '/invites/{invite_id}/resend', 'POST'] as const
}

export function usePostInvitesInviteIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invites>['resend']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitesInviteIdResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invites>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invites>['resend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invites(params).resend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRealmTestWelcomeBotCustomMessageKey() {
  return ['realm', '/realm/test_welcome_bot_custom_message', 'POST'] as const
}

export function usePostRealmTestWelcomeBotCustomMessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.realm.test_welcome_bot_custom_message.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.realm.test_welcome_bot_custom_message.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[0]
      options?: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealmTestWelcomeBotCustomMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.realm.test_welcome_bot_custom_message.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[0]
        options?: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[0]
            options?: Parameters<typeof client.realm.test_welcome_bot_custom_message.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.realm.test_welcome_bot_custom_message.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegisterKey() {
  return ['register', '/register', 'POST'] as const
}

export function usePostRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.register.post>[0]
      options?: Parameters<typeof client.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.register.post>[0]
        options?: Parameters<typeof client.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.register.post>[0]
            options?: Parameters<typeof client.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetServerSettingsKey() {
  return ['server_settings', '/server_settings'] as const
}

export function useGetServerSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.server_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.server_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServerSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.server_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServerSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.server_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.server_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServerSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.server_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.server_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSettingsKey() {
  return ['settings', '/settings', 'PATCH'] as const
}

export function usePatchSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.settings.patch>[0]
      options?: Parameters<typeof client.settings.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.settings.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.settings.patch>[0]
        options?: Parameters<typeof client.settings.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.settings.patch>[0]
            options?: Parameters<typeof client.settings.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStreamsStreamIdMembersKey(params: Parameters<typeof client.streams>[0]) {
  return ['streams', '/streams/{stream_id}/members', params] as const
}

export function useGetStreamsStreamIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.streams>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsStreamIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStreamsStreamIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.streams>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsStreamIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStreamsKey(options?: Parameters<typeof client.streams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams', keyArgs] as const
}

export function useGetStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.streams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.streams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStreamsStreamIdKey(params: Parameters<typeof client.streams>[0]) {
  return ['streams', '/streams/{stream_id}', params] as const
}

export function useGetStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.streams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsStreamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.streams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsStreamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteStreamsStreamIdKey() {
  return ['streams', '/streams/{stream_id}', 'DELETE'] as const
}

export function useDeleteStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStreamsStreamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.streams(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchStreamsStreamIdKey() {
  return ['streams', '/streams/{stream_id}', 'PATCH'] as const
}

export function usePatchStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.streams>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchStreamsStreamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.streams>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.streams>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.streams>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.streams(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStreamsStreamIdEmailAddressKey(
  params: Parameters<typeof client.streams>[0],
  options?: Parameters<ReturnType<typeof client.streams>['email_address']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/{stream_id}/email_address', params, keyArgs] as const
}

export function useGetStreamsStreamIdEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.streams>['email_address']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsStreamIdEmailAddressKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams(params).email_address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStreamsStreamIdEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.streams>['email_address']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsStreamIdEmailAddressKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['email_address']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams(params).email_address.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStreamsStreamIdDeleteTopicKey() {
  return ['streams', '/streams/{stream_id}/delete_topic', 'POST'] as const
}

export function usePostStreamsStreamIdDeleteTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.streams>['delete_topic']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['delete_topic']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStreamsStreamIdDeleteTopicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['delete_topic']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[0]
            options?: Parameters<ReturnType<typeof client.streams>['delete_topic']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .streams(params)
          .delete_topic.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTypingKey() {
  return ['typing', '/typing', 'POST'] as const
}

export function usePostTyping<
  TError = Exclude<Awaited<ReturnType<typeof client.typing.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.typing.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.typing.post>[0]
      options?: Parameters<typeof client.typing.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTypingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.typing.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.typing.post>[0]
        options?: Parameters<typeof client.typing.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.typing.post>[0]
            options?: Parameters<typeof client.typing.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.typing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesMessageIdTypingKey() {
  return ['messages', '/messages/{message_id}/typing', 'POST'] as const
}

export function usePostMessagesMessageIdTyping<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['typing']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['typing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['typing']['post']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['typing']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesMessageIdTypingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.messages>['typing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.messages>['typing']['post']>[0]
        options?: Parameters<ReturnType<typeof client.messages>['typing']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.messages>['typing']['post']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['typing']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages(params).typing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelsCreateKey() {
  return ['channels', '/channels/create', 'POST'] as const
}

export function usePostChannelsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channels.create.post>[0]
      options?: Parameters<typeof client.channels.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channels.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channels.create.post>[0]
        options?: Parameters<typeof client.channels.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channels.create.post>[0]
            options?: Parameters<typeof client.channels.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserGroupsCreateKey() {
  return ['user_groups', '/user_groups/create', 'POST'] as const
}

export function usePostUserGroupsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.user_groups.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_groups.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user_groups.create.post>[0]
      options?: Parameters<typeof client.user_groups.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserGroupsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user_groups.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user_groups.create.post>[0]
        options?: Parameters<typeof client.user_groups.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user_groups.create.post>[0]
            options?: Parameters<typeof client.user_groups.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_groups.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserGroupsUserGroupIdMembersKey(
  params: Parameters<typeof client.user_groups>[0],
  options?: Parameters<ReturnType<typeof client.user_groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_groups', '/user_groups/{user_group_id}/members', params, keyArgs] as const
}

export function useGetUserGroupsUserGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGroupsUserGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGroupsUserGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGroupsUserGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserGroupsUserGroupIdMembersKey() {
  return ['user_groups', '/user_groups/{user_group_id}/members', 'POST'] as const
}

export function usePostUserGroupsUserGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserGroupsUserGroupIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.user_groups>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_groups(params).members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserGroupsUserGroupIdKey() {
  return ['user_groups', '/user_groups/{user_group_id}', 'PATCH'] as const
}

export function usePatchUserGroupsUserGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.user_groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserGroupsUserGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user_groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.user_groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user_groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.user_groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_groups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserGroupsKey() {
  return ['user_groups', '/user_groups'] as const
}

export function useGetUserGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.user_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.user_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserGroupsUserGroupIdSubgroupsKey(
  params: Parameters<typeof client.user_groups>[0],
  options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_groups', '/user_groups/{user_group_id}/subgroups', params, keyArgs] as const
}

export function useGetUserGroupsUserGroupIdSubgroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGroupsUserGroupIdSubgroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_groups(params).subgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGroupsUserGroupIdSubgroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGroupsUserGroupIdSubgroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_groups(params).subgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserGroupsUserGroupIdSubgroupsKey() {
  return ['user_groups', '/user_groups/{user_group_id}/subgroups', 'POST'] as const
}

export function usePostUserGroupsUserGroupIdSubgroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserGroupsUserGroupIdSubgroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['subgroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.user_groups>['subgroups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .user_groups(params)
          .subgroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserGroupsUserGroupIdMembersUserIdKey(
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

export function useGetUserGroupsUserGroupIdMembersUserId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGroupsUserGroupIdMembersUserIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_groups(params).members(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGroupsUserGroupIdMembersUserId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGroupsUserGroupIdMembersUserIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user_groups>['members']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user_groups(params).members(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserGroupsUserGroupIdDeactivateKey() {
  return ['user_groups', '/user_groups/{user_group_id}/deactivate', 'POST'] as const
}

export function usePostUserGroupsUserGroupIdDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_groups>['deactivate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserGroupsUserGroupIdDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_groups>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.user_groups>['deactivate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .user_groups(params)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelFoldersCreateKey() {
  return ['channel_folders', '/channel_folders/create', 'POST'] as const
}

export function usePostChannelFoldersCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.channel_folders.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel_folders.create.post>[0]
      options?: Parameters<typeof client.channel_folders.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelFoldersCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.channel_folders.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel_folders.create.post>[0]
        options?: Parameters<typeof client.channel_folders.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel_folders.create.post>[0]
            options?: Parameters<typeof client.channel_folders.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel_folders.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelFoldersKey() {
  return ['channel_folders', '/channel_folders'] as const
}

export function useGetChannelFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.channel_folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChannelFoldersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel_folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.channel_folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChannelFoldersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.channel_folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel_folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchChannelFoldersKey() {
  return ['channel_folders', '/channel_folders', 'PATCH'] as const
}

export function usePatchChannelFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.channel_folders.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channel_folders.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channel_folders.patch>[0]
      options?: Parameters<typeof client.channel_folders.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchChannelFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channel_folders.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channel_folders.patch>[0]
        options?: Parameters<typeof client.channel_folders.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channel_folders.patch>[0]
            options?: Parameters<typeof client.channel_folders.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel_folders.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchChannelFoldersChannelFolderIdKey() {
  return ['channel_folders', '/channel_folders/{channel_folder_id}', 'PATCH'] as const
}

export function usePatchChannelFoldersChannelFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel_folders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel_folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel_folders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channel_folders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.channel_folders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchChannelFoldersChannelFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel_folders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channel_folders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.channel_folders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channel_folders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.channel_folders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel_folders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBotsBotIdApiKeyKey(params: Parameters<typeof client.bots>[0]) {
  return ['bots', '/bots/{bot_id}/api_key', params] as const
}

export function useGetBotsBotIdApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bots>['api_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdApiKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bots(params).api_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsBotIdApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bots>['api_key']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsBotIdApiKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bots(params).api_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBotsBotIdApiKeyRegenerateKey() {
  return ['bots', '/bots/{bot_id}/api_key/regenerate', 'POST'] as const
}

export function usePostBotsBotIdApiKeyRegenerate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBotsBotIdApiKeyRegenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bots>['api_key']['regenerate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .bots(params)
          .api_key.regenerate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRealTimeKey() {
  return ['real-time', '/real-time', 'POST'] as const
}

export function usePostRealTime<
  TError = Exclude<Awaited<ReturnType<(typeof client)['real-time']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['real-time']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['real-time']['post']>[0]
      options?: Parameters<(typeof client)['real-time']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRealTimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['real-time']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['real-time']['post']>[0]
        options?: Parameters<(typeof client)['real-time']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['real-time']['post']>[0]
            options?: Parameters<(typeof client)['real-time']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['real-time'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestErrorHandlingKey() {
  return ['rest-error-handling', '/rest-error-handling', 'POST'] as const
}

export function usePostRestErrorHandling<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['rest-error-handling']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['rest-error-handling']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['rest-error-handling']['post']>[0]
      options?: Parameters<(typeof client)['rest-error-handling']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestErrorHandlingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['rest-error-handling']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['rest-error-handling']['post']>[0]
        options?: Parameters<(typeof client)['rest-error-handling']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['rest-error-handling']['post']>[0]
            options?: Parameters<(typeof client)['rest-error-handling']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['rest-error-handling'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostZulipOutgoingWebhookKey() {
  return ['zulip-outgoing-webhook', '/zulip-outgoing-webhook', 'POST'] as const
}

export function usePostZulipOutgoingWebhook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['zulip-outgoing-webhook']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['zulip-outgoing-webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[0]
      options?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostZulipOutgoingWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['zulip-outgoing-webhook']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[0]
        options?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[0]
            options?: Parameters<(typeof client)['zulip-outgoing-webhook']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['zulip-outgoing-webhook'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCallsBigbluebuttonCreateKey(
  options: Parameters<typeof client.calls.bigbluebutton.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calls', '/calls/bigbluebutton/create', keyArgs] as const
}

export function useGetCallsBigbluebuttonCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.calls.bigbluebutton.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallsBigbluebuttonCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calls.bigbluebutton.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallsBigbluebuttonCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.calls.bigbluebutton.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallsBigbluebuttonCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.calls.bigbluebutton.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calls.bigbluebutton.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCallsNextcloudTalkCreateKey() {
  return ['calls', '/calls/nextcloud_talk/create', 'POST'] as const
}

export function usePostCallsNextcloudTalkCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.nextcloud_talk.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.calls.nextcloud_talk.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.calls.nextcloud_talk.create.post>[0]
      options?: Parameters<typeof client.calls.nextcloud_talk.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsNextcloudTalkCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.calls.nextcloud_talk.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.calls.nextcloud_talk.create.post>[0]
        options?: Parameters<typeof client.calls.nextcloud_talk.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.calls.nextcloud_talk.create.post>[0]
            options?: Parameters<typeof client.calls.nextcloud_talk.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.calls.nextcloud_talk.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsWebexCreateKey() {
  return ['calls', '/calls/webex/create', 'POST'] as const
}

export function usePostCallsWebexCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.webex.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.calls.webex.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.calls.webex.create.post>[0]
      options?: Parameters<typeof client.calls.webex.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsWebexCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.calls.webex.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.calls.webex.create.post>[0]
        options?: Parameters<typeof client.calls.webex.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.calls.webex.create.post>[0]
            options?: Parameters<typeof client.calls.webex.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.calls.webex.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsGoogleMeetCreateKey() {
  return ['calls', '/calls/google_meet/create', 'POST'] as const
}

export function usePostCallsGoogleMeetCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.google_meet.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.calls.google_meet.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.calls.google_meet.create.post>[0]
      options?: Parameters<typeof client.calls.google_meet.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsGoogleMeetCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.calls.google_meet.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.calls.google_meet.create.post>[0]
        options?: Parameters<typeof client.calls.google_meet.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.calls.google_meet.create.post>[0]
            options?: Parameters<typeof client.calls.google_meet.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.calls.google_meet.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsConstructorgroupsCreateKey() {
  return ['calls', '/calls/constructorgroups/create', 'POST'] as const
}

export function usePostCallsConstructorgroupsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.calls.constructorgroups.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.calls.constructorgroups.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.calls.constructorgroups.create.post>[0]
      options?: Parameters<typeof client.calls.constructorgroups.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsConstructorgroupsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.calls.constructorgroups.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.calls.constructorgroups.create.post>[0]
        options?: Parameters<typeof client.calls.constructorgroups.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.calls.constructorgroups.create.post>[0]
            options?: Parameters<typeof client.calls.constructorgroups.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.calls.constructorgroups.create.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
