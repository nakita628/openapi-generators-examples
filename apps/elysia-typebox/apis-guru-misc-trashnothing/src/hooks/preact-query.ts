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

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getFeedbackKey() {
  return ['feedback'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getPhotosKey() {
  return ['photos'] as const
}

export function getPostsKey() {
  return ['posts'] as const
}

export function getStoriesKey() {
  return ['stories'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getConversationsQueryKey(options?: Parameters<typeof client.conversations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations', keyArgs] as const
}

export function getConversationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(options?: Parameters<typeof client.conversations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsQueryKey>
  >({
    queryKey: getConversationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversations<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversations<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutConversationsArchiveAllMutationKey() {
  return ['conversations', '/conversations/archive-all', 'PUT'] as const
}

export function getPutConversationsArchiveAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.conversations)['archive-all']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.conversations)['archive-all']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.conversations)['archive-all']['put']>[0]
      options?: Parameters<(typeof client.conversations)['archive-all']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsArchiveAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['archive-all'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsArchiveAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.conversations)['archive-all']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.conversations)['archive-all']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.conversations)['archive-all']['put']>[0]
          options?: Parameters<(typeof client.conversations)['archive-all']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsArchiveAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConversationsMarkAllReadMutationKey() {
  return ['conversations', '/conversations/mark-all-read', 'PUT'] as const
}

export function getPutConversationsMarkAllReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.conversations)['mark-all-read']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.conversations)['mark-all-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.conversations)['mark-all-read']['put']>[0]
      options?: Parameters<(typeof client.conversations)['mark-all-read']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsMarkAllReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations['mark-all-read'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsMarkAllRead<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.conversations)['mark-all-read']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.conversations)['mark-all-read']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.conversations)['mark-all-read']['put']>[0]
          options?: Parameters<(typeof client.conversations)['mark-all-read']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsMarkAllReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsSearchQueryKey(
  options: Parameters<typeof client.conversations.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/search', keyArgs] as const
}

export function getConversationsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.get>>['error'], null>,
>(options: Parameters<typeof client.conversations.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsSearchQueryKey>
  >({
    queryKey: getConversationsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConversationsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversationsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversations.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversations.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConversationsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteConversationsConversationIdMutationKey() {
  return ['conversations', '/conversations/{conversation_id}', 'DELETE'] as const
}

export function getDeleteConversationsConversationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['delete']>[0]
      options: Parameters<ReturnType<typeof client.conversations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsConversationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['delete']>[0]
          options: Parameters<ReturnType<typeof client.conversations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConversationsConversationIdMutationOptions<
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

export function getPutConversationsConversationIdArchiveMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/archive', 'PUT'] as const
}

export function getPutConversationsConversationIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['archive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['archive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsConversationIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsConversationIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['archive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['archive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['archive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsConversationIdArchiveMutationOptions<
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

export function getPutConversationsConversationIdBlockMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/block', 'PUT'] as const
}

export function getPutConversationsConversationIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['block']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['block']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['block']['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['block']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsConversationIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).block.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsConversationIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['block']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['block']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['block']['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['block']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsConversationIdBlockMutationOptions<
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

export function getPutConversationsConversationIdMarkReadMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/mark-read', 'PUT'] as const
}

export function getPutConversationsConversationIdMarkReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['mark-read']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['mark-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['mark-read']['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['mark-read']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsConversationIdMarkReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params)['mark-read'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsConversationIdMarkRead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['mark-read']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['mark-read']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['mark-read']['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['mark-read']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsConversationIdMarkReadMutationOptions<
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

export function getConversationsConversationIdMessagesQueryKey(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{conversation_id}/messages', params, keyArgs] as const
}

export function getConversationsConversationIdMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsConversationIdMessagesQueryKey>
  >({
    queryKey: getConversationsConversationIdMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversations(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsConversationIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversationIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversationsConversationIdMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsConversationIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsConversationIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsConversationIdMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConversationsConversationIdReplyMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/reply', 'POST'] as const
}

export function getPostConversationsConversationIdReplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['reply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['reply']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['reply']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversationIdReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).reply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConversationIdReply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['reply']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['reply']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['reply']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversationIdReplyMutationOptions<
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

export function getPostConversationsConversationIdReportMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/report', 'POST'] as const
}

export function getPostConversationsConversationIdReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['report']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['report']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations>['report']['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['report']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsConversationIdReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsConversationIdReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['report']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['report']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversations>['report']['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['report']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsConversationIdReportMutationOptions<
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

export function getPutConversationsConversationIdUnarchiveMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/unarchive', 'PUT'] as const
}

export function getPutConversationsConversationIdUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsConversationIdUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsConversationIdUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['unarchive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['unarchive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['unarchive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsConversationIdUnarchiveMutationOptions<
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

export function getPutConversationsConversationIdUnblockMutationKey() {
  return ['conversations', '/conversations/{conversation_id}/unblock', 'PUT'] as const
}

export function getPutConversationsConversationIdUnblockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['unblock']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations>['unblock']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations>['unblock']['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations>['unblock']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsConversationIdUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations(params).unblock.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsConversationIdUnblock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations>['unblock']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations>['unblock']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversations>['unblock']['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversations>['unblock']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversationsConversationIdUnblockMutationOptions<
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

export function getPostFeedbackMutationKey() {
  return ['feedback', '/feedback', 'POST'] as const
}

export function getPostFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.feedback.post>[0]
      options?: Parameters<typeof client.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.feedback.post>[0]
          options?: Parameters<typeof client.feedback.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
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
    queryKey: getGroupsQueryKey(options),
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

export function getGroupsMultipleQueryKey(
  options: Parameters<typeof client.groups.multiple.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/multiple', keyArgs] as const
}

export function getGroupsMultipleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.multiple.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.multiple.get>>['error'], null>,
>(options: Parameters<typeof client.groups.multiple.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.multiple.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsMultipleQueryKey>
  >({
    queryKey: getGroupsMultipleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.multiple.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsMultiple<
  TData = Extract<Awaited<ReturnType<typeof client.groups.multiple.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.multiple.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.multiple.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsMultipleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.multiple.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGroupsMultipleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsMultiple<
  TData = Extract<Awaited<ReturnType<typeof client.groups.multiple.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.multiple.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.multiple.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsMultipleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.multiple.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGroupsMultipleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsSubscribeMutationKey() {
  return ['groups', '/groups/subscribe', 'POST'] as const
}

export function getPostGroupsSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.subscribe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.subscribe.post>[0]
      options?: Parameters<typeof client.groups.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.subscribe.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.subscribe.post>[0]
          options?: Parameters<typeof client.groups.subscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsSubscribeMutationOptions<TError, TOnMutateResult>()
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
  return ['groups', '/groups/{group_id}', params] as const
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

export function getPostGroupsGroupIdAnswersMutationKey() {
  return ['groups', '/groups/{group_id}/answers', 'POST'] as const
}

export function getPostGroupsGroupIdAnswersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['answers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['answers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['answers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['answers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdAnswersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).answers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdAnswers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['answers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['answers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['answers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['answers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsGroupIdAnswersMutationOptions<TError, TOnMutateResult>(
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

export function getPostGroupsGroupIdContactMutationKey() {
  return ['groups', '/groups/{group_id}/contact', 'POST'] as const
}

export function getPostGroupsGroupIdContactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['contact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['contact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['contact']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['contact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).contact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['contact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['contact']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['contact']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['contact']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsGroupIdContactMutationOptions<TError, TOnMutateResult>(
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

export function getPostGroupsGroupIdUnsubscribeMutationKey() {
  return ['groups', '/groups/{group_id}/unsubscribe', 'POST'] as const
}

export function getPostGroupsGroupIdUnsubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['unsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['unsubscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['unsubscribe']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['unsubscribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).unsubscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['unsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['unsubscribe']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['unsubscribe']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['unsubscribe']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsGroupIdUnsubscribeMutationOptions<TError, TOnMutateResult>(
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

export function getPostPhotosMutationKey() {
  return ['photos', '/photos', 'POST'] as const
}

export function getPostPhotosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.photos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.photos.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.photos.post>[0]
      options?: Parameters<typeof client.photos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhotosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.photos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhotos<
  TError = Exclude<Awaited<ReturnType<typeof client.photos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.photos.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.photos.post>[0]
          options?: Parameters<typeof client.photos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhotosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhotosMultipleQueryKey(
  options: Parameters<typeof client.photos.multiple.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['photos', '/photos/multiple', keyArgs] as const
}

export function getPhotosMultipleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.photos.multiple.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.photos.multiple.get>>['error'], null>,
>(options: Parameters<typeof client.photos.multiple.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.photos.multiple.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhotosMultipleQueryKey>
  >({
    queryKey: getPhotosMultipleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.photos.multiple.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhotosMultiple<
  TData = Extract<Awaited<ReturnType<typeof client.photos.multiple.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.photos.multiple.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.photos.multiple.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhotosMultipleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.photos.multiple.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPhotosMultipleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePhotosMultiple<
  TData = Extract<Awaited<ReturnType<typeof client.photos.multiple.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.photos.multiple.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.photos.multiple.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPhotosMultipleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.photos.multiple.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPhotosMultipleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePhotosPhotoIdMutationKey() {
  return ['photos', '/photos/{photo_id}', 'DELETE'] as const
}

export function getDeletePhotosPhotoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.photos>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.photos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.photos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.photos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.photos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhotosPhotoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.photos(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhotosPhotoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.photos>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.photos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.photos>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.photos>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.photos>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhotosPhotoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPhotosPhotoIdRotateMutationKey() {
  return ['photos', '/photos/{photo_id}/rotate', 'POST'] as const
}

export function getPostPhotosPhotoIdRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.photos>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.photos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.photos>['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.photos>['rotate']['post']>[0]
      options: Parameters<ReturnType<typeof client.photos>['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhotosPhotoIdRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.photos(params).rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhotosPhotoIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.photos>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.photos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.photos>['rotate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.photos>['rotate']['post']>[0]
          options: Parameters<ReturnType<typeof client.photos>['rotate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhotosPhotoIdRotateMutationOptions<TError, TOnMutateResult>(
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

export function getPostsQueryKey(options: Parameters<typeof client.posts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts', keyArgs] as const
}

export function getPostsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.get>>['error'], null>,
>(options: Parameters<typeof client.posts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostsQueryKey>
  >({
    queryKey: getPostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.posts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePosts<
  TData = Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePosts<
  TData = Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPostsMutationKey() {
  return ['posts', '/posts', 'POST'] as const
}

export function getPostPostsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.posts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.posts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.posts.post>[0]
      options?: Parameters<typeof client.posts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosts<
  TError = Exclude<Awaited<ReturnType<typeof client.posts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.posts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.posts.post>[0]
          options?: Parameters<typeof client.posts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostsAllQueryKey(options: Parameters<typeof client.posts.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/all', keyArgs] as const
}

export function getPostsAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.posts.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.all.get>>['error'], null>,
>(options: Parameters<typeof client.posts.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.posts.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostsAllQueryKey>
  >({
    queryKey: getPostsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.posts.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePostsAll<
  TData = Extract<Awaited<ReturnType<typeof client.posts.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPostsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsAll<
  TData = Extract<Awaited<ReturnType<typeof client.posts.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPostsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostsAllChangesQueryKey(
  options: Parameters<typeof client.posts.all.changes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/all/changes', keyArgs] as const
}

export function getPostsAllChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.posts.all.changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.all.changes.get>>['error'], null>,
>(options: Parameters<typeof client.posts.all.changes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.posts.all.changes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostsAllChangesQueryKey>
  >({
    queryKey: getPostsAllChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.posts.all.changes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePostsAllChanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.posts.all.changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.all.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.all.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsAllChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.all.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPostsAllChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsAllChanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.posts.all.changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.all.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.all.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsAllChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.all.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPostsAllChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostsMultipleQueryKey(options: Parameters<typeof client.posts.multiple.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/multiple', keyArgs] as const
}

export function getPostsMultipleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.posts.multiple.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.multiple.get>>['error'], null>,
>(options: Parameters<typeof client.posts.multiple.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.posts.multiple.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostsMultipleQueryKey>
  >({
    queryKey: getPostsMultipleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.posts.multiple.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePostsMultiple<
  TData = Extract<Awaited<ReturnType<typeof client.posts.multiple.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.multiple.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.multiple.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsMultipleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.multiple.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPostsMultipleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsMultiple<
  TData = Extract<Awaited<ReturnType<typeof client.posts.multiple.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.multiple.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.multiple.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsMultipleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.multiple.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPostsMultipleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostsSearchQueryKey(options: Parameters<typeof client.posts.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts', '/posts/search', keyArgs] as const
}

export function getPostsSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.posts.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.search.get>>['error'], null>,
>(options: Parameters<typeof client.posts.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.posts.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostsSearchQueryKey>
  >({
    queryKey: getPostsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.posts.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePostsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.posts.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPostsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.posts.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.posts.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.posts.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.posts.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPostsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostsPostIdQueryKey(params: Parameters<typeof client.posts>[0]) {
  return ['posts', '/posts/{post_id}', params] as const
}

export function getPostsPostIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.posts>[0],
  options?: Parameters<ReturnType<typeof client.posts>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostsPostIdQueryKey>
  >({
    queryKey: getPostsPostIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .posts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostsPostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsPostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.posts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPostsPostIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsPostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsPostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.posts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPostsPostIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPostsPostIdMutationKey() {
  return ['posts', '/posts/{post_id}', 'PUT'] as const
}

export function getPutPostsPostIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.posts>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.posts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPostsPostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPostsPostId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.posts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPostsPostIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePostsPostIdMutationKey() {
  return ['posts', '/posts/{post_id}', 'DELETE'] as const
}

export function getDeletePostsPostIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePostsPostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePostsPostId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.posts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePostsPostIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPostsPostIdBookmarkMutationKey() {
  return ['posts', '/posts/{post_id}/bookmark', 'PUT'] as const
}

export function getPutPostsPostIdBookmarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['bookmark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['bookmark']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posts>['bookmark']['put']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['bookmark']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPostsPostIdBookmarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).bookmark.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPostsPostIdBookmark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['bookmark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['bookmark']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posts>['bookmark']['put']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['bookmark']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPostsPostIdBookmarkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePostsPostIdBookmarkMutationKey() {
  return ['posts', '/posts/{post_id}/bookmark', 'DELETE'] as const
}

export function getDeletePostsPostIdBookmarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['bookmark']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['bookmark']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posts>['bookmark']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['bookmark']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePostsPostIdBookmarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).bookmark.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePostsPostIdBookmark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['bookmark']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['bookmark']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posts>['bookmark']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['bookmark']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePostsPostIdBookmarkMutationOptions<TError, TOnMutateResult>(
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

export function getPostsPostIdDisplayQueryKey(params: Parameters<typeof client.posts>[0]) {
  return ['posts', '/posts/{post_id}/display', params] as const
}

export function getPostsPostIdDisplayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options?: Parameters<ReturnType<typeof client.posts>['display']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['display']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostsPostIdDisplayQueryKey>
  >({
    queryKey: getPostsPostIdDisplayQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .posts(params)
        .display.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostsPostIdDisplay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['display']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsPostIdDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.posts>['display']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPostsPostIdDisplayQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsPostIdDisplay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['display']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsPostIdDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.posts>['display']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPostsPostIdDisplayQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPostsPostIdPromiseMutationKey() {
  return ['posts', '/posts/{post_id}/promise', 'PUT'] as const
}

export function getPutPostsPostIdPromiseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['promise']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['promise']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posts>['promise']['put']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['promise']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPostsPostIdPromiseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).promise.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPostsPostIdPromise<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['promise']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['promise']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posts>['promise']['put']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['promise']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPostsPostIdPromiseMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPostsPostIdReplyMutationKey() {
  return ['posts', '/posts/{post_id}/reply', 'POST'] as const
}

export function getPostPostsPostIdReplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['reply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.posts>['reply']['post']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['reply']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostsPostIdReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).reply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostsPostIdReply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['reply']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['reply']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.posts>['reply']['post']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['reply']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostsPostIdReplyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPostsPostIdReportMutationKey() {
  return ['posts', '/posts/{post_id}/report', 'POST'] as const
}

export function getPostPostsPostIdReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['report']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['report']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.posts>['report']['post']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['report']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostsPostIdReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostsPostIdReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['report']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['report']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.posts>['report']['post']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['report']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostsPostIdReportMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPostsPostIdSatisfyMutationKey() {
  return ['posts', '/posts/{post_id}/satisfy', 'PUT'] as const
}

export function getPutPostsPostIdSatisfyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['satisfy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['satisfy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posts>['satisfy']['put']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['satisfy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPostsPostIdSatisfyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).satisfy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPostsPostIdSatisfy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['satisfy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['satisfy']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posts>['satisfy']['put']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['satisfy']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPostsPostIdSatisfyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPostsPostIdShareMutationKey() {
  return ['posts', '/posts/{post_id}/share', 'POST'] as const
}

export function getPostPostsPostIdShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['share']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['share']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posts>['share']['post']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['share']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostsPostIdShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).share.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostsPostIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['share']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['share']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posts>['share']['post']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['share']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostsPostIdShareMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPostsPostIdUnpromiseMutationKey() {
  return ['posts', '/posts/{post_id}/unpromise', 'PUT'] as const
}

export function getPutPostsPostIdUnpromiseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['unpromise']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['unpromise']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posts>['unpromise']['put']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['unpromise']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPostsPostIdUnpromiseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).unpromise.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPostsPostIdUnpromise<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['unpromise']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['unpromise']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posts>['unpromise']['put']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['unpromise']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPostsPostIdUnpromiseMutationOptions<TError, TOnMutateResult>(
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

export function getPutPostsPostIdWithdrawMutationKey() {
  return ['posts', '/posts/{post_id}/withdraw', 'PUT'] as const
}

export function getPutPostsPostIdWithdrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['withdraw']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['withdraw']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posts>['withdraw']['put']>[0]
      options?: Parameters<ReturnType<typeof client.posts>['withdraw']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPostsPostIdWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params).withdraw.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPostsPostIdWithdraw<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['withdraw']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['withdraw']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posts>['withdraw']['put']>[0]
          options?: Parameters<ReturnType<typeof client.posts>['withdraw']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPostsPostIdWithdrawMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoriesQueryKey(options?: Parameters<typeof client.stories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stories', '/stories', keyArgs] as const
}

export function getStoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stories.get>>['error'], null>,
>(options?: Parameters<typeof client.stories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoriesQueryKey>
  >({
    queryKey: getStoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStories<
  TData = Extract<Awaited<ReturnType<typeof client.stories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStories<
  TData = Extract<Awaited<ReturnType<typeof client.stories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStoriesMutationKey() {
  return ['stories', '/stories', 'POST'] as const
}

export function getPostStoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stories.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stories.post>[0]
      options?: Parameters<typeof client.stories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStories<
  TError = Exclude<Awaited<ReturnType<typeof client.stories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.stories.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.stories.post>[0]
          options?: Parameters<typeof client.stories.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoriesStoryIdQueryKey(
  params: Parameters<typeof client.stories>[0],
  options?: Parameters<ReturnType<typeof client.stories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stories', '/stories/{story_id}', params, keyArgs] as const
}

export function getStoriesStoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: Parameters<ReturnType<typeof client.stories>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoriesStoryIdQueryKey>
  >({
    queryKey: getStoriesStoryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoriesStoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoriesStoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStoriesStoryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoriesStoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoriesStoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStoriesStoryIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutStoriesStoryIdLikeMutationKey() {
  return ['stories', '/stories/{story_id}/like', 'PUT'] as const
}

export function getPutStoriesStoryIdLikeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stories>['like']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stories>['like']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stories>['like']['put']>[0]
      options?: Parameters<ReturnType<typeof client.stories>['like']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStoriesStoryIdLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stories(params).like.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStoriesStoryIdLike<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stories>['like']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['like']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.stories>['like']['put']>[0]
          options?: Parameters<ReturnType<typeof client.stories>['like']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStoriesStoryIdLikeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutStoriesStoryIdUnlikeMutationKey() {
  return ['stories', '/stories/{story_id}/unlike', 'PUT'] as const
}

export function getPutStoriesStoryIdUnlikeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stories>['unlike']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stories>['unlike']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stories>['unlike']['put']>[0]
      options?: Parameters<ReturnType<typeof client.stories>['unlike']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStoriesStoryIdUnlikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stories(params).unlike.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStoriesStoryIdUnlike<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stories>['unlike']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['unlike']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.stories>['unlike']['put']>[0]
          options?: Parameters<ReturnType<typeof client.stories>['unlike']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStoriesStoryIdUnlikeMutationOptions<TError, TOnMutateResult>(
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

export function getPostStoriesStoryIdViewedMutationKey() {
  return ['stories', '/stories/{story_id}/viewed', 'POST'] as const
}

export function getPostStoriesStoryIdViewedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stories>['viewed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stories>['viewed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stories>['viewed']['post']>[0]
      options?: Parameters<ReturnType<typeof client.stories>['viewed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoriesStoryIdViewedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stories(params).viewed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoriesStoryIdViewed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stories>['viewed']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stories>['viewed']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.stories>['viewed']['post']>[0]
          options?: Parameters<ReturnType<typeof client.stories>['viewed']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoriesStoryIdViewedMutationOptions<TError, TOnMutateResult>(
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

export function getPutUsersMeMutationKey() {
  return ['users', '/users/me', 'PUT'] as const
}

export function getPutUsersMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.put>[0]
      options?: Parameters<typeof client.users.me.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.put>[0]
          options?: Parameters<typeof client.users.me.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeAlertsQueryKey() {
  return ['users', '/users/me/alerts'] as const
}

export function getUsersMeAlertsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alerts.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.alerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.alerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeAlertsQueryKey>
  >({
    queryKey: getUsersMeAlertsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMeAlerts<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeAlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMeAlerts<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeAlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeAlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersMeAlertsMutationKey() {
  return ['users', '/users/me/alerts', 'PUT'] as const
}

export function getPutUsersMeAlertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alerts.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.alerts.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.alerts.put>[0]
      options?: Parameters<typeof client.users.me.alerts.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMeAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.alerts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersMeAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.alerts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.alerts.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.alerts.put>[0]
          options?: Parameters<typeof client.users.me.alerts.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersMeAlertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersMeAlertsAlertIdMutationKey() {
  return ['users', '/users/me/alerts/{alert_id}', 'DELETE'] as const
}

export function getDeleteUsersMeAlertsAlertIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.alerts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.me.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.me.alerts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.me.alerts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users.me.alerts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMeAlertsAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.alerts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersMeAlertsAlertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.me.alerts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.me.alerts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.me.alerts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users.me.alerts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users.me.alerts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMeAlertsAlertIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostUsersMeEmailMutationKey() {
  return ['users', '/users/me/email', 'POST'] as const
}

export function getPostUsersMeEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.email.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.email.post>[0]
      options?: Parameters<typeof client.users.me.email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.email.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.email.post>[0]
          options?: Parameters<typeof client.users.me.email.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersMeEmailNotBouncingMutationKey() {
  return ['users', '/users/me/email/not-bouncing', 'PUT'] as const
}

export function getPutUsersMeEmailNotBouncingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me.email)['not-bouncing']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users.me.email)['not-bouncing']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.users.me.email)['not-bouncing']['put']>[0]
      options?: Parameters<(typeof client.users.me.email)['not-bouncing']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMeEmailNotBouncingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.email['not-bouncing'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersMeEmailNotBouncing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me.email)['not-bouncing']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.me.email)['not-bouncing']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.users.me.email)['not-bouncing']['put']>[0]
          options?: Parameters<(typeof client.users.me.email)['not-bouncing']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersMeEmailNotBouncingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeGroupsQueryKey(
  options?: Parameters<typeof client.users.me.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/groups', keyArgs] as const
}

export function getUsersMeGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeGroupsQueryKey>
  >({
    queryKey: getUsersMeGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMeGroups<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMeGroups<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersMeLocationMutationKey() {
  return ['users', '/users/me/location', 'PUT'] as const
}

export function getPutUsersMeLocationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.location.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.location.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.location.put>[0]
      options?: Parameters<typeof client.users.me.location.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMeLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.location.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersMeLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.location.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.location.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.location.put>[0]
          options?: Parameters<typeof client.users.me.location.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersMeLocationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeNoticesQueryKey(
  options?: Parameters<typeof client.users.me.notices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/notices', keyArgs] as const
}

export function getUsersMeNoticesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.notices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.notices.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.notices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.notices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeNoticesQueryKey>
  >({
    queryKey: getUsersMeNoticesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.notices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMeNotices<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.notices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.notices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.notices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeNoticesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.notices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeNoticesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMeNotices<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.notices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.notices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.notices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeNoticesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.notices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeNoticesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersMePostLocationsQueryKey() {
  return ['users', '/users/me/post-locations'] as const
}

export function getUsersMePostLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.me)['post-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['post-locations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.users.me)['post-locations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users.me)['post-locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMePostLocationsQueryKey>
  >({
    queryKey: getUsersMePostLocationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me['post-locations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMePostLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.me)['post-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['post-locations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.me)['post-locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMePostLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users.me)['post-locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMePostLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMePostLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.me)['post-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['post-locations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.me)['post-locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMePostLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users.me)['post-locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMePostLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersMePostLocationsMutationKey() {
  return ['users', '/users/me/post-locations', 'PUT'] as const
}

export function getPutUsersMePostLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['post-locations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users.me)['post-locations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.users.me)['post-locations']['put']>[0]
      options?: Parameters<(typeof client.users.me)['post-locations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMePostLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me['post-locations'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersMePostLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['post-locations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.me)['post-locations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.users.me)['post-locations']['put']>[0]
          options?: Parameters<(typeof client.users.me)['post-locations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersMePostLocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMePostsQueryKey(options: Parameters<typeof client.users.me.posts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/posts', keyArgs] as const
}

export function getUsersMePostsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.posts.get>>['error'], null>,
>(options: Parameters<typeof client.users.me.posts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.posts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMePostsQueryKey>
  >({
    queryKey: getUsersMePostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.posts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMePosts<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.posts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.posts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMePostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.me.posts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersMePostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMePosts<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.posts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.posts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.posts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMePostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.me.posts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersMePostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersMePostsSearchQueryKey(
  options: Parameters<typeof client.users.me.posts.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me/posts/search', keyArgs] as const
}

export function getUsersMePostsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.posts.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.posts.search.get>>['error'], null>,
>(options: Parameters<typeof client.users.me.posts.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.posts.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMePostsSearchQueryKey>
  >({
    queryKey: getUsersMePostsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.posts.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMePostsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.posts.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.posts.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.posts.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMePostsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.me.posts.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersMePostsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMePostsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.me.posts.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.posts.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.posts.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMePostsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.me.posts.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersMePostsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMeProfileImageMutationKey() {
  return ['users', '/users/me/profile-image', 'POST'] as const
}

export function getPostUsersMeProfileImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['profile-image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users.me)['profile-image']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.users.me)['profile-image']['post']>[0]
      options?: Parameters<(typeof client.users.me)['profile-image']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeProfileImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me['profile-image'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeProfileImage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['profile-image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.me)['profile-image']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.users.me)['profile-image']['post']>[0]
          options?: Parameters<(typeof client.users.me)['profile-image']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeProfileImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeProfileImagesQueryKey() {
  return ['users', '/users/me/profile-images'] as const
}

export function getUsersMeProfileImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.me)['profile-images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['profile-images']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.users.me)['profile-images']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users.me)['profile-images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeProfileImagesQueryKey>
  >({
    queryKey: getUsersMeProfileImagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me['profile-images'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMeProfileImages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.me)['profile-images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['profile-images']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.me)['profile-images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeProfileImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users.me)['profile-images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeProfileImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMeProfileImages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.me)['profile-images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['profile-images']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.me)['profile-images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeProfileImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users.me)['profile-images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeProfileImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMeResendVerificationMutationKey() {
  return ['users', '/users/me/resend-verification', 'POST'] as const
}

export function getPostUsersMeResendVerificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['resend-verification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users.me)['resend-verification']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.users.me)['resend-verification']['post']>[0]
      options?: Parameters<(typeof client.users.me)['resend-verification']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeResendVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me['resend-verification'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeResendVerification<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['resend-verification']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.me)['resend-verification']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.users.me)['resend-verification']['post']>[0]
          options?: Parameters<(typeof client.users.me)['resend-verification']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeResendVerificationMutationOptions<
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

export function getPostUsersMeResetPasswordMutationKey() {
  return ['users', '/users/me/reset-password', 'POST'] as const
}

export function getPostUsersMeResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users.me)['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.users.me)['reset-password']['post']>[0]
      options?: Parameters<(typeof client.users.me)['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeResetPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.me)['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.me)['reset-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.users.me)['reset-password']['post']>[0]
          options?: Parameters<(typeof client.users.me)['reset-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeResetPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersReportMutationKey() {
  return ['users', '/users/report', 'POST'] as const
}

export function getPostUsersReportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.report.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.report.post>[0]
      options?: Parameters<typeof client.users.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersReport<
  TError = Exclude<Awaited<ReturnType<typeof client.users.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.report.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.report.post>[0]
          options?: Parameters<typeof client.users.report.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersReportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}', params] as const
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
    queryKey: getUsersUserIdQueryKey(params),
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

export function getUsersUserIdDisplayQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}/display', params] as const
}

export function getUsersUserIdDisplayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['display']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['display']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdDisplayQueryKey>
  >({
    queryKey: getUsersUserIdDisplayQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .display.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdDisplay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['display']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['display']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdDisplayQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserIdDisplay<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['display']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['display']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['display']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdDisplayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['display']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdDisplayQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersUserIdFeedbackMutationKey() {
  return ['users', '/users/{user_id}/feedback', 'POST'] as const
}

export function getPostUsersUserIdFeedbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['feedback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['feedback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['feedback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['feedback']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['feedback']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['feedback']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdFeedbackMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUsersUserIdFeedbackMutationKey() {
  return ['users', '/users/{user_id}/feedback', 'DELETE'] as const
}

export function getDeleteUsersUserIdFeedbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['feedback']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['feedback']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['feedback']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['feedback']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).feedback.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['feedback']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['feedback']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['feedback']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['feedback']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdFeedbackMutationOptions<TError, TOnMutateResult>(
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

export function getUsersUserIdPostsQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['posts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/posts', params, keyArgs] as const
}

export function getUsersUserIdPostsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['posts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['posts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPostsQueryKey>
  >({
    queryKey: getUsersUserIdPostsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .posts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdPosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['posts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['posts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersUserIdPostsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserIdPosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['posts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['posts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersUserIdPostsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserIdPostsSearchQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['posts']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/posts/search', params, keyArgs] as const
}

export function getUsersUserIdPostsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['posts']['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['posts']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPostsSearchQueryKey>
  >({
    queryKey: getUsersUserIdPostsSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .posts.search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdPostsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['posts']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPostsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['posts']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUsersUserIdPostsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdPostsSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['posts']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['posts']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPostsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['posts']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUsersUserIdPostsSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserIdProfileImageQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['profile-image']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/profile-image', params, keyArgs] as const
}

export function getUsersUserIdProfileImageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['profile-image']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdProfileImageQueryKey>
  >({
    queryKey: getUsersUserIdProfileImageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['profile-image'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdProfileImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdProfileImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profile-image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdProfileImageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdProfileImage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profile-image']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdProfileImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profile-image']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdProfileImageQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
