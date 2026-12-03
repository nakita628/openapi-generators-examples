import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiV1ChatDeleteMutationKey() {
  return ['api', '/api/v1/chat.delete', 'POST'] as const
}

export function getPostApiV1ChatDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.delete']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChatReactMutationKey() {
  return ['api', '/api/v1/chat.react', 'POST'] as const
}

export function getPostApiV1ChatReactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.react']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.react']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.react']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.react']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatReactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.react'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatReact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.react']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.react']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.react']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.react']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatReactMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChatUpdateMutationKey() {
  return ['api', '/api/v1/chat.update', 'POST'] as const
}

export function getPostApiV1ChatUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.update']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChatReportMessageMutationKey() {
  return ['api', '/api/v1/chat.reportMessage', 'POST'] as const
}

export function getPostApiV1ChatReportMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.reportMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.reportMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.reportMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.reportMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatReportMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.reportMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatReportMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.reportMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.reportMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.reportMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.reportMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatReportMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChatFollowMessageMutationKey() {
  return ['api', '/api/v1/chat.followMessage', 'POST'] as const
}

export function getPostApiV1ChatFollowMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.followMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.followMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.followMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.followMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatFollowMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.followMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatFollowMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.followMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.followMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.followMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.followMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatFollowMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChatUnfollowMessageMutationKey() {
  return ['api', '/api/v1/chat.unfollowMessage', 'POST'] as const
}

export function getPostApiV1ChatUnfollowMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.unfollowMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.unfollowMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.unfollowMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.unfollowMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatUnfollowMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.unfollowMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatUnfollowMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.unfollowMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.unfollowMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.unfollowMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.unfollowMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatUnfollowMessageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChatGetMessageQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getMessage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getMessage', keyArgs] as const
}

export function getApiV1ChatGetMessageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getMessage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetMessageQueryKey>
  >({
    queryKey: getApiV1ChatGetMessageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getMessage'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetMessage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetMessageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getMessage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatGetMessageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ChatGetThreadsListQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getThreadsList']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getThreadsList', keyArgs] as const
}

export function getApiV1ChatGetThreadsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getThreadsList']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetThreadsListQueryKey>
  >({
    queryKey: getApiV1ChatGetThreadsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getThreadsList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetThreadsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetThreadsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getThreadsList']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatGetThreadsListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ChatGetDeletedMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getDeletedMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getDeletedMessages', keyArgs] as const
}

export function getApiV1ChatGetDeletedMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getDeletedMessages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetDeletedMessagesQueryKey>
  >({
    queryKey: getApiV1ChatGetDeletedMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getDeletedMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetDeletedMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetDeletedMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getDeletedMessages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatGetDeletedMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ChatGetDiscussionsQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getDiscussions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getDiscussions', keyArgs] as const
}

export function getApiV1ChatGetDiscussionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getDiscussions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetDiscussionsQueryKey>
  >({
    queryKey: getApiV1ChatGetDiscussionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getDiscussions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetDiscussions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetDiscussionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getDiscussions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatGetDiscussionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ChatGetMentionedMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getMentionedMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getMentionedMessages', keyArgs] as const
}

export function getApiV1ChatGetMentionedMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getMentionedMessages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetMentionedMessagesQueryKey>
  >({
    queryKey: getApiV1ChatGetMentionedMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getMentionedMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetMentionedMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetMentionedMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getMentionedMessages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1ChatGetMentionedMessagesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ChatGetMessageReadReceiptsQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getMessageReadReceipts', keyArgs] as const
}

export function getApiV1ChatGetMessageReadReceiptsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetMessageReadReceiptsQueryKey>
  >({
    queryKey: getApiV1ChatGetMessageReadReceiptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getMessageReadReceipts'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetMessageReadReceipts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetMessageReadReceiptsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1ChatGetMessageReadReceiptsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ChatGetPinnedMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getPinnedMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getPinnedMessages', keyArgs] as const
}

export function getApiV1ChatGetPinnedMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getPinnedMessages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetPinnedMessagesQueryKey>
  >({
    queryKey: getApiV1ChatGetPinnedMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getPinnedMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetPinnedMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetPinnedMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getPinnedMessages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatGetPinnedMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ChatGetMessagesMutationKey() {
  return ['api', '/api/v1/chat.getMessages', 'POST'] as const
}

export function getPostApiV1ChatGetMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getMessages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.getMessages']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.getMessages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatGetMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.getMessages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatGetMessages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMessages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.getMessages']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.getMessages']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatGetMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChatGetStarredMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getStarredMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getStarredMessages', keyArgs] as const
}

export function getApiV1ChatGetStarredMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getStarredMessages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetStarredMessagesQueryKey>
  >({
    queryKey: getApiV1ChatGetStarredMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getStarredMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetStarredMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetStarredMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getStarredMessages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatGetStarredMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ChatGetThreadMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getThreadMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getThreadMessages', keyArgs] as const
}

export function getApiV1ChatGetThreadMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getThreadMessages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetThreadMessagesQueryKey>
  >({
    queryKey: getApiV1ChatGetThreadMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getThreadMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetThreadMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetThreadMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getThreadMessages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatGetThreadMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ChatReadThreadMutationKey() {
  return ['api', '/api/v1/chat.readThread', 'POST'] as const
}

export function getPostApiV1ChatReadThreadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.readThread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.readThread']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.readThread']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.readThread']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatReadThreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.readThread'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatReadThread<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.readThread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.readThread']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.readThread']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.readThread']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatReadThreadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChatIgnoreUserQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.ignoreUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.ignoreUser', keyArgs] as const
}

export function getApiV1ChatIgnoreUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.ignoreUser']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatIgnoreUserQueryKey>
  >({
    queryKey: getApiV1ChatIgnoreUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.ignoreUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatIgnoreUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatIgnoreUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.ignoreUser']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatIgnoreUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ChatPinMessageMutationKey() {
  return ['api', '/api/v1/chat.pinMessage', 'POST'] as const
}

export function getPostApiV1ChatPinMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.pinMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.pinMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.pinMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.pinMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatPinMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.pinMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatPinMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.pinMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.pinMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.pinMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.pinMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatPinMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChatUnPinMessageMutationKey() {
  return ['api', '/api/v1/chat.unPinMessage', 'POST'] as const
}

export function getPostApiV1ChatUnPinMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.unPinMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.unPinMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.unPinMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.unPinMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatUnPinMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.unPinMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatUnPinMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.unPinMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.unPinMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.unPinMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.unPinMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatUnPinMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChatPostMessageMutationKey() {
  return ['api', '/api/v1/chat.postMessage', 'POST'] as const
}

export function getPostApiV1ChatPostMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.postMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.postMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.postMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.postMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatPostMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.postMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatPostMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.postMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.postMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.postMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.postMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatPostMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChatSearchQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.search', keyArgs] as const
}

export function getApiV1ChatSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatSearchQueryKey>
  >({
    queryKey: getApiV1ChatSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.search'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ChatSendMessageMutationKey() {
  return ['api', '/api/v1/chat.sendMessage', 'POST'] as const
}

export function getPostApiV1ChatSendMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.sendMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.sendMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.sendMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.sendMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatSendMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.sendMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatSendMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.sendMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.sendMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.sendMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.sendMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatSendMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChatStarMessageMutationKey() {
  return ['api', '/api/v1/chat.starMessage', 'POST'] as const
}

export function getPostApiV1ChatStarMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.starMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.starMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.starMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.starMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatStarMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.starMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatStarMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.starMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.starMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.starMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.starMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatStarMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChatUnStarMessageMutationKey() {
  return ['api', '/api/v1/chat.unStarMessage', 'POST'] as const
}

export function getPostApiV1ChatUnStarMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.unStarMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.unStarMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['chat.unStarMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['chat.unStarMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChatUnStarMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['chat.unStarMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChatUnStarMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.unStarMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.unStarMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['chat.unStarMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['chat.unStarMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1ChatUnStarMessageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChatSyncThreadsListQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.syncThreadsList']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.syncThreadsList', keyArgs] as const
}

export function getApiV1ChatSyncThreadsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.syncThreadsList']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatSyncThreadsListQueryKey>
  >({
    queryKey: getApiV1ChatSyncThreadsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.syncThreadsList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatSyncThreadsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatSyncThreadsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.syncThreadsList']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatSyncThreadsListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ChatSyncThreadMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.syncThreadMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.syncThreadMessages', keyArgs] as const
}

export function getApiV1ChatSyncThreadMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.syncThreadMessages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatSyncThreadMessagesQueryKey>
  >({
    queryKey: getApiV1ChatSyncThreadMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.syncThreadMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatSyncThreadMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatSyncThreadMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.syncThreadMessages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatSyncThreadMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ChatSyncMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.syncMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.syncMessages', keyArgs] as const
}

export function getApiV1ChatSyncMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.syncMessages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatSyncMessagesQueryKey>
  >({
    queryKey: getApiV1ChatSyncMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.syncMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatSyncMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatSyncMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.syncMessages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatSyncMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ChatGetURLPreviewQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getURLPreview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getURLPreview', keyArgs] as const
}

export function getApiV1ChatGetURLPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['chat.getURLPreview']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChatGetURLPreviewQueryKey>
  >({
    queryKey: getApiV1ChatGetURLPreviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['chat.getURLPreview'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChatGetURLPreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChatGetURLPreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getURLPreview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1ChatGetURLPreviewQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ImBlockUserMutationKey() {
  return ['api', '/api/v1/im.blockUser', 'POST'] as const
}

export function getPostApiV1ImBlockUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['im.blockUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['im.blockUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['im.blockUser']['post']>[0]
      options: Parameters<(typeof client.api.v1)['im.blockUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImBlockUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['im.blockUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ImBlockUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['im.blockUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['im.blockUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['im.blockUser']['post']>[0]
            options: Parameters<(typeof client.api.v1)['im.blockUser']['post']>[1]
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
    const mutationDefaults = getPostApiV1ImBlockUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DmCloseMutationKey() {
  return ['api', '/api/v1/dm.close', 'POST'] as const
}

export function getPostApiV1DmCloseMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.close']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['dm.close']['post']>[0]
      options: Parameters<(typeof client.api.v1)['dm.close']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DmCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['dm.close'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DmClose<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.close']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.close']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['dm.close']['post']>[0]
            options: Parameters<(typeof client.api.v1)['dm.close']['post']>[1]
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
    const mutationDefaults = getPostApiV1DmCloseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DmCountersQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.counters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.counters', keyArgs] as const
}

export function getApiV1DmCountersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['dm.counters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DmCountersQueryKey>
  >({
    queryKey: getApiV1DmCountersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['dm.counters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DmCounters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DmCountersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.counters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1DmCountersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DmCreateMutationKey() {
  return ['api', '/api/v1/dm.create', 'POST'] as const
}

export function getPostApiV1DmCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['dm.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['dm.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DmCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['dm.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DmCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['dm.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['dm.create']['post']>[1]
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
    const mutationDefaults = getPostApiV1DmCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DmDeleteMutationKey() {
  return ['api', '/api/v1/dm.delete', 'POST'] as const
}

export function getPostApiV1DmDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['dm.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['dm.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DmDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['dm.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DmDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['dm.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['dm.delete']['post']>[1]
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
    const mutationDefaults = getPostApiV1DmDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DmFilesQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.files', keyArgs] as const
}

export function getApiV1DmFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api.v1)['dm.files']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DmFilesQueryKey>
  >({
    queryKey: getApiV1DmFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['dm.files'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DmFiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DmFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1DmFilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DmHistoryQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.history', keyArgs] as const
}

export function getApiV1DmHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api.v1)['dm.history']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DmHistoryQueryKey>
  >({
    queryKey: getApiV1DmHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['dm.history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DmHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DmHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1DmHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DmListEveryoneQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.list.everyone']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.list.everyone', keyArgs] as const
}

export function getApiV1DmListEveryoneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['dm.list.everyone']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DmListEveryoneQueryKey>
  >({
    queryKey: getApiV1DmListEveryoneQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['dm.list.everyone'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DmListEveryone<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DmListEveryoneQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.list.everyone']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1DmListEveryoneQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DmListQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.list', keyArgs] as const
}

export function getApiV1DmListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api.v1)['dm.list']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DmListQueryKey>
  >({
    queryKey: getApiV1DmListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['dm.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DmList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DmListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.list']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1DmListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DmMembersQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.members', keyArgs] as const
}

export function getApiV1DmMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>['error'], null>,
>(options: Parameters<(typeof client.api.v1)['dm.members']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DmMembersQueryKey>
  >({
    queryKey: getApiV1DmMembersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['dm.members'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DmMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DmMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1DmMembersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DmMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.messages', keyArgs] as const
}

export function getApiV1DmMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['dm.messages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DmMessagesQueryKey>
  >({
    queryKey: getApiV1DmMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['dm.messages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DmMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DmMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.messages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1DmMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DmMessagesOthersQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.messages.others']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.messages.others', keyArgs] as const
}

export function getApiV1DmMessagesOthersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['dm.messages.others']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DmMessagesOthersQueryKey>
  >({
    queryKey: getApiV1DmMessagesOthersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['dm.messages.others'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DmMessagesOthers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DmMessagesOthersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.messages.others']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiV1DmMessagesOthersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DmOpenMutationKey() {
  return ['api', '/api/v1/dm.open', 'POST'] as const
}

export function getPostApiV1DmOpenMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.open']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.open']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['dm.open']['post']>[0]
      options: Parameters<(typeof client.api.v1)['dm.open']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DmOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['dm.open'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DmOpen<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.open']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.open']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['dm.open']['post']>[0]
            options: Parameters<(typeof client.api.v1)['dm.open']['post']>[1]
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
    const mutationDefaults = getPostApiV1DmOpenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DmSetTopicMutationKey() {
  return ['api', '/api/v1/dm.setTopic', 'POST'] as const
}

export function getPostApiV1DmSetTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.setTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dm.setTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['dm.setTopic']['post']>[0]
      options: Parameters<(typeof client.api.v1)['dm.setTopic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DmSetTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['dm.setTopic'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DmSetTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.setTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.setTopic']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['dm.setTopic']['post']>[0]
            options: Parameters<(typeof client.api.v1)['dm.setTopic']['post']>[1]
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
    const mutationDefaults = getPostApiV1DmSetTopicMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1AutotranslateGetProviderUiMetadataQueryKey() {
  return ['api', '/api/v1/autotranslate.getProviderUiMetadata'] as const
}

export function getApiV1AutotranslateGetProviderUiMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AutotranslateGetProviderUiMetadataQueryKey>
  >({
    queryKey: getApiV1AutotranslateGetProviderUiMetadataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['autotranslate.getProviderUiMetadata'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AutotranslateGetProviderUiMetadata<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AutotranslateGetProviderUiMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1AutotranslateGetProviderUiMetadataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1AutotranslateGetSupportedLanguagesQueryKey(
  options: Parameters<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/autotranslate.getSupportedLanguages', keyArgs] as const
}

export function getApiV1AutotranslateGetSupportedLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AutotranslateGetSupportedLanguagesQueryKey>
  >({
    queryKey: getApiV1AutotranslateGetSupportedLanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['autotranslate.getSupportedLanguages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AutotranslateGetSupportedLanguages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AutotranslateGetSupportedLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1AutotranslateGetSupportedLanguagesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1AutotranslateSaveSettingsMutationKey() {
  return ['api', '/api/v1/autotranslate.saveSettings', 'POST'] as const
}

export function getPostApiV1AutotranslateSaveSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.saveSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['autotranslate.saveSettings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['autotranslate.saveSettings']['post']>[0]
      options: Parameters<(typeof client.api.v1)['autotranslate.saveSettings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AutotranslateSaveSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['autotranslate.saveSettings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1AutotranslateSaveSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.saveSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['autotranslate.saveSettings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['autotranslate.saveSettings']['post']>[0]
            options: Parameters<(typeof client.api.v1)['autotranslate.saveSettings']['post']>[1]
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
    const mutationDefaults = getPostApiV1AutotranslateSaveSettingsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1AutotranslateTranslateMessageMutationKey() {
  return ['api', '/api/v1/autotranslate.translateMessage', 'POST'] as const
}

export function getPostApiV1AutotranslateTranslateMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.translateMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['autotranslate.translateMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['autotranslate.translateMessage']['post']>[0]
      options: Parameters<(typeof client.api.v1)['autotranslate.translateMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AutotranslateTranslateMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['autotranslate.translateMessage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1AutotranslateTranslateMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.translateMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['autotranslate.translateMessage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['autotranslate.translateMessage']['post']>[0]
            options: Parameters<(typeof client.api.v1)['autotranslate.translateMessage']['post']>[1]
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
    const mutationDefaults = getPostApiV1AutotranslateTranslateMessageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
