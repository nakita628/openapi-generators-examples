import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function usePostApiV1ChatDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1ChatReact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.react']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatReactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1ChatUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1ChatReportMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.reportMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatReportMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1ChatFollowMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.followMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatFollowMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1ChatUnfollowMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.unfollowMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatUnfollowMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChatGetMessageQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getMessage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getMessage', keyArgs] as const
}

export function getApiV1ChatGetMessageQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getMessage']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetMessageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getMessage'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetMessage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMessage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetMessageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getMessage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetMessageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getMessage'].get({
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

export function getApiV1ChatGetThreadsListQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getThreadsList']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getThreadsList', keyArgs] as const
}

export function getApiV1ChatGetThreadsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getThreadsList']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetThreadsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getThreadsList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetThreadsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadsList']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetThreadsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getThreadsList']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetThreadsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getThreadsList'].get({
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

export function getApiV1ChatGetDeletedMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getDeletedMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getDeletedMessages', keyArgs] as const
}

export function getApiV1ChatGetDeletedMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getDeletedMessages']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetDeletedMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getDeletedMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetDeletedMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getDeletedMessages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetDeletedMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getDeletedMessages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetDeletedMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getDeletedMessages'].get({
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

export function getApiV1ChatGetDiscussionsQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getDiscussions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getDiscussions', keyArgs] as const
}

export function getApiV1ChatGetDiscussionsQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getDiscussions']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetDiscussionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getDiscussions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetDiscussions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getDiscussions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetDiscussionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getDiscussions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetDiscussionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getDiscussions'].get({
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

export function getApiV1ChatGetMentionedMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getMentionedMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getMentionedMessages', keyArgs] as const
}

export function getApiV1ChatGetMentionedMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getMentionedMessages']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetMentionedMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getMentionedMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetMentionedMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMentionedMessages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetMentionedMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getMentionedMessages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetMentionedMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getMentionedMessages'].get({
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

export function getApiV1ChatGetMessageReadReceiptsQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getMessageReadReceipts', keyArgs] as const
}

export function getApiV1ChatGetMessageReadReceiptsQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetMessageReadReceiptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getMessageReadReceipts'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetMessageReadReceipts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetMessageReadReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getMessageReadReceipts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetMessageReadReceiptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getMessageReadReceipts'].get({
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

export function getApiV1ChatGetPinnedMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getPinnedMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getPinnedMessages', keyArgs] as const
}

export function getApiV1ChatGetPinnedMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getPinnedMessages']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetPinnedMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getPinnedMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetPinnedMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getPinnedMessages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetPinnedMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getPinnedMessages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetPinnedMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getPinnedMessages'].get({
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

export function usePostApiV1ChatGetMessages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getMessages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatGetMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChatGetStarredMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getStarredMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getStarredMessages', keyArgs] as const
}

export function getApiV1ChatGetStarredMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getStarredMessages']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetStarredMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getStarredMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetStarredMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getStarredMessages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetStarredMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getStarredMessages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetStarredMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getStarredMessages'].get({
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

export function getApiV1ChatGetThreadMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getThreadMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getThreadMessages', keyArgs] as const
}

export function getApiV1ChatGetThreadMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getThreadMessages']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetThreadMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getThreadMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetThreadMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getThreadMessages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetThreadMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getThreadMessages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetThreadMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getThreadMessages'].get({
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

export function usePostApiV1ChatReadThread<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.readThread']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatReadThreadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChatIgnoreUserQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.ignoreUser']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.ignoreUser', keyArgs] as const
}

export function getApiV1ChatIgnoreUserQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.ignoreUser']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatIgnoreUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.ignoreUser'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatIgnoreUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.ignoreUser']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatIgnoreUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.ignoreUser']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatIgnoreUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.ignoreUser'].get({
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

export function usePostApiV1ChatPinMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.pinMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatPinMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1ChatUnPinMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.unPinMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatUnPinMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1ChatPostMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.postMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatPostMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChatSearchQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.search', keyArgs] as const
}

export function getApiV1ChatSearchQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.search']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.search'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.search'].get({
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

export function usePostApiV1ChatSendMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.sendMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatSendMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1ChatStarMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.starMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatStarMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1ChatUnStarMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.unStarMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ChatUnStarMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ChatSyncThreadsListQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.syncThreadsList']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.syncThreadsList', keyArgs] as const
}

export function getApiV1ChatSyncThreadsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.syncThreadsList']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatSyncThreadsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.syncThreadsList'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatSyncThreadsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadsList']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatSyncThreadsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.syncThreadsList']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatSyncThreadsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.syncThreadsList'].get({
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

export function getApiV1ChatSyncThreadMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.syncThreadMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.syncThreadMessages', keyArgs] as const
}

export function getApiV1ChatSyncThreadMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.syncThreadMessages']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatSyncThreadMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.syncThreadMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatSyncThreadMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.syncThreadMessages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatSyncThreadMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.syncThreadMessages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatSyncThreadMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.syncThreadMessages'].get({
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

export function getApiV1ChatSyncMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.syncMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.syncMessages', keyArgs] as const
}

export function getApiV1ChatSyncMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.syncMessages']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatSyncMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.syncMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatSyncMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.syncMessages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatSyncMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.syncMessages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatSyncMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.syncMessages'].get({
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

export function getApiV1ChatGetURLPreviewQueryKey(
  options: Parameters<(typeof client.api.v1)['chat.getURLPreview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chat.getURLPreview', keyArgs] as const
}

export function getApiV1ChatGetURLPreviewQueryOptions(
  options: Parameters<(typeof client.api.v1)['chat.getURLPreview']['get']>[0],
) {
  return {
    queryKey: getApiV1ChatGetURLPreviewQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['chat.getURLPreview'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChatGetURLPreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['chat.getURLPreview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChatGetURLPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['chat.getURLPreview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ChatGetURLPreviewQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['chat.getURLPreview'].get({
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

export function usePostApiV1ImBlockUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['im.blockUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ImBlockUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1DmClose<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.close']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DmCloseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DmCountersQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.counters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.counters', keyArgs] as const
}

export function getApiV1DmCountersQueryOptions(
  options: Parameters<(typeof client.api.v1)['dm.counters']['get']>[0],
) {
  return {
    queryKey: getApiV1DmCountersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['dm.counters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DmCounters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.counters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DmCountersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.counters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DmCountersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['dm.counters'].get({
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

export function usePostApiV1DmCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DmCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1DmDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DmDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DmFilesQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.files', keyArgs] as const
}

export function getApiV1DmFilesQueryOptions(
  options: Parameters<(typeof client.api.v1)['dm.files']['get']>[0],
) {
  return {
    queryKey: getApiV1DmFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['dm.files'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DmFiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DmFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DmFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['dm.files'].get({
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

export function getApiV1DmHistoryQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.history', keyArgs] as const
}

export function getApiV1DmHistoryQueryOptions(
  options: Parameters<(typeof client.api.v1)['dm.history']['get']>[0],
) {
  return {
    queryKey: getApiV1DmHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['dm.history'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DmHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DmHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DmHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['dm.history'].get({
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

export function getApiV1DmListEveryoneQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.list.everyone']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.list.everyone', keyArgs] as const
}

export function getApiV1DmListEveryoneQueryOptions(
  options: Parameters<(typeof client.api.v1)['dm.list.everyone']['get']>[0],
) {
  return {
    queryKey: getApiV1DmListEveryoneQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['dm.list.everyone'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DmListEveryone<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.list.everyone']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DmListEveryoneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.list.everyone']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DmListEveryoneQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['dm.list.everyone'].get({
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

export function getApiV1DmListQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.list', keyArgs] as const
}

export function getApiV1DmListQueryOptions(
  options: Parameters<(typeof client.api.v1)['dm.list']['get']>[0],
) {
  return {
    queryKey: getApiV1DmListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['dm.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DmList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DmListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DmListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['dm.list'].get({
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

export function getApiV1DmMembersQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.members', keyArgs] as const
}

export function getApiV1DmMembersQueryOptions(
  options: Parameters<(typeof client.api.v1)['dm.members']['get']>[0],
) {
  return {
    queryKey: getApiV1DmMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['dm.members'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DmMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DmMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DmMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['dm.members'].get({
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

export function getApiV1DmMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.messages', keyArgs] as const
}

export function getApiV1DmMessagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['dm.messages']['get']>[0],
) {
  return {
    queryKey: getApiV1DmMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['dm.messages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DmMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DmMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DmMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['dm.messages'].get({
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

export function getApiV1DmMessagesOthersQueryKey(
  options: Parameters<(typeof client.api.v1)['dm.messages.others']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dm.messages.others', keyArgs] as const
}

export function getApiV1DmMessagesOthersQueryOptions(
  options: Parameters<(typeof client.api.v1)['dm.messages.others']['get']>[0],
) {
  return {
    queryKey: getApiV1DmMessagesOthersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['dm.messages.others'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DmMessagesOthers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['dm.messages.others']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DmMessagesOthersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['dm.messages.others']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DmMessagesOthersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['dm.messages.others'].get({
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

export function usePostApiV1DmOpen<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['dm.open']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DmOpenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiV1DmSetTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dm.setTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DmSetTopicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AutotranslateGetProviderUiMetadataQueryKey() {
  return ['api', '/api/v1/autotranslate.getProviderUiMetadata'] as const
}

export function getApiV1AutotranslateGetProviderUiMetadataQueryOptions(
  options: Parameters<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>[0],
) {
  return {
    queryKey: getApiV1AutotranslateGetProviderUiMetadataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['autotranslate.getProviderUiMetadata'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AutotranslateGetProviderUiMetadata<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AutotranslateGetProviderUiMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['autotranslate.getProviderUiMetadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AutotranslateGetProviderUiMetadataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['autotranslate.getProviderUiMetadata'].get({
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

export function getApiV1AutotranslateGetSupportedLanguagesQueryKey(
  options: Parameters<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/autotranslate.getSupportedLanguages', keyArgs] as const
}

export function getApiV1AutotranslateGetSupportedLanguagesQueryOptions(
  options: Parameters<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>[0],
) {
  return {
    queryKey: getApiV1AutotranslateGetSupportedLanguagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['autotranslate.getSupportedLanguages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AutotranslateGetSupportedLanguages<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AutotranslateGetSupportedLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['autotranslate.getSupportedLanguages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AutotranslateGetSupportedLanguagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['autotranslate.getSupportedLanguages'].get({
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

export function usePostApiV1AutotranslateSaveSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.saveSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AutotranslateSaveSettingsMutationOptions<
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

export function usePostApiV1AutotranslateTranslateMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['autotranslate.translateMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AutotranslateTranslateMessageMutationOptions<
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
